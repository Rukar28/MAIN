import cv2
import asyncio
import logging
from ultralytics import YOLO
import numpy as np
from typing import Optional

logger = logging.getLogger(__name__)

class ElephantDetector:
    def __init__(self):
        # Load YOLOv8 model
        self.model = YOLO("yolov8n.pt")
        self.camera: Optional[cv2.VideoCapture] = None
        self.detection_active = False
        
    async def start_detection(self, connection_manager):
        """Start elephant detection and send results via WebSocket"""
        self.detection_active = True
        
        try:
            # Initialize camera
            self.camera = cv2.VideoCapture(0, cv2.CAP_DSHOW)
            self.camera.set(3, 640)
            self.camera.set(4, 480)
            
            if not self.camera.isOpened():
                await connection_manager.broadcast({
                    "type": "error",
                    "message": "Could not access camera"
                })
                return
            
            await connection_manager.broadcast({
                "type": "info", 
                "message": "Elephant detection started - Camera activated"
            })
            
            while self.detection_active:
                # Read frame from camera
                ret, frame = self.camera.read()
                
                if not ret:
                    logger.warning("Failed to grab frame")
                    await asyncio.sleep(0.1)
                    continue
                
                # Run YOLO detection
                results = self.model(frame, verbose=False)
                elephant_found = False
                detections = []

                # Check for elephant detections
                for box in results[0].boxes:
                    cls_id = int(box.cls[0])
                    cls_name = self.model.names[cls_id].lower()
                    
                    if cls_name == "elephant":
                        elephant_found = True
                        x1, y1, x2, y2 = map(int, box.xyxy[0])
                        confidence = float(box.conf[0])
                        
                        detections.append({
                            "class": cls_name,
                            "confidence": round(confidence, 2),
                            "bbox": [x1, y1, x2, y2]
                        })
                
                # Send detection results to all connected clients
                await connection_manager.broadcast({
                    "type": "detection",
                    "elephant_detected": elephant_found,
                    "detections": detections,
                    "message": f"🐘 Elephant detected! {len(detections)} found" if elephant_found else "No elephant detected"
                })
                
                # Small delay
                await asyncio.sleep(0.1)
                
        except Exception as e:
            logger.error(f"Error in detection: {e}")
            await connection_manager.broadcast({
                "type": "error",
                "message": f"Detection error: {str(e)}"
            })
        finally:
            self.stop_detection()
    
    def stop_detection(self):
        """Stop detection and release camera"""
        self.detection_active = False
        if self.camera:
            self.camera.release()
        logger.info("Elephant detection stopped")


# Global detector instance
detector = ElephantDetector()

async def start_detection(connection_manager):
    """Start the elephant detection system"""
    await detector.start_detection(connection_manager)