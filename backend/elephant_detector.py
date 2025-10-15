import cv2
import asyncio
import threading
import time
from ultralytics import YOLO
from typing import Optional, Callable
import logging

logger = logging.getLogger(__name__)

class ElephantDetector:
    def __init__(self):
        self.model = YOLO("yolov8n.pt")
        self.cap: Optional[cv2.VideoCapture] = None
        self.detection_active = False
        self.detection_thread: Optional[threading.Thread] = None
        self.last_detection_time = 0
        self.detection_cooldown = 2.0  # seconds between detections
        
    def is_detection_active(self) -> bool:
        """Check if detection is currently running"""
        return self.detection_active
    
    def start_detection(self, callback: Optional[Callable] = None):
        """Start elephant detection in a separate thread"""
        if self.detection_active:
            logger.warning("Detection already active")
            return
            
        self.detection_active = True
        self.detection_thread = threading.Thread(
            target=self._detection_loop,
            args=(callback,),
            daemon=True
        )
        self.detection_thread.start()
        logger.info("Elephant detection started")
    
    def stop_detection(self):
        """Stop elephant detection"""
        self.detection_active = False
        if self.cap:
            self.cap.release()
            self.cap = None
        logger.info("Elephant detection stopped")
    
    def _detection_loop(self, callback: Optional[Callable] = None):
        """Main detection loop running in separate thread"""
        try:
            # Initialize camera
            self.cap = cv2.VideoCapture(0, cv2.CAP_DSHOW)
            if not self.cap.isOpened():
                logger.error("Camera could not be opened")
                return
                
            self.cap.set(3, 640)
            self.cap.set(4, 480)
            
            logger.info("Camera initialized, starting detection loop")
            
            while self.detection_active:
                ret, frame = self.cap.read()
                if not ret:
                    logger.warning("Failed to grab frame")
                    continue
                
                # Run YOLO detection
                results = self.model(frame, verbose=False)
                elephant_found = False
                confidence = 0.0
                
                # Check for elephant detections
                for box in results[0].boxes:
                    cls_id = int(box.cls[0])
                    cls_name = self.model.names[cls_id].lower()
                    conf = float(box.conf[0])
                    
                    if cls_name == "elephant" and conf > 0.5:  # confidence threshold
                        elephant_found = True
                        confidence = conf
                        
                        # Get bounding box coordinates
                        x1, y1, x2, y2 = box.xyxy[0]
                        
                        # Draw bounding box on frame
                        cv2.rectangle(frame, (int(x1), int(y1)), (int(x2), int(y2)), (0, 0, 255), 3)
                        cv2.putText(frame, f"ELEPHANT DETECTED! ({conf:.2f})", (50, 50),
                                   cv2.FONT_HERSHEY_SIMPLEX, 1.2, (0, 0, 255), 3)
                        
                        # Send detection notification (with cooldown)
                        current_time = time.time()
                        if current_time - self.last_detection_time > self.detection_cooldown:
                            self.last_detection_time = current_time
                            
                            detection_data = {
                                "type": "elephant_detected",
                                "confidence": confidence,
                                "bbox": {
                                    "x1": int(x1),
                                    "y1": int(y1),
                                    "x2": int(x2),
                                    "y2": int(y2)
                                },
                                "timestamp": current_time
                            }
                            
                            if callback:
                                try:
                                    # Run callback in asyncio event loop
                                    loop = asyncio.new_event_loop()
                                    asyncio.set_event_loop(loop)
                                    loop.run_until_complete(callback(detection_data))
                                    loop.close()
                                except Exception as e:
                                    logger.error(f"Error in detection callback: {e}")
                        
                        break  # Only process first elephant detection
                
                if not elephant_found:
                    cv2.putText(frame, "No elephant detected", (50, 50),
                               cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 255, 0), 2)
                
                # Show frame (optional - can be disabled for headless operation)
                cv2.imshow("Elephant Detector", frame)
                
                # Check for quit key
                if cv2.waitKey(1) & 0xFF == ord('q'):
                    break
                    
        except Exception as e:
            logger.error(f"Error in detection loop: {e}")
        finally:
            self.cleanup()
    
    def cleanup(self):
        """Clean up resources"""
        if self.cap:
            self.cap.release()
            self.cap = None
        cv2.destroyAllWindows()
        self.detection_active = False
        logger.info("Detection cleanup completed")

# Global detector instance
detector = ElephantDetector()

async def start_detection(connection_manager):
    """Start detection with WebSocket broadcasting"""
    def broadcast_detection(detection_data):
        """Broadcast detection to all connected WebSocket clients"""
        return connection_manager.broadcast(detection_data)
    
    detector.start_detection(broadcast_detection)

def stop_detection():
    """Stop the detection process"""
    detector.stop_detection()

