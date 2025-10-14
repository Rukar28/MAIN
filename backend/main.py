from fastapi import FastAPI, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
import asyncio
import logging
import cv2
from ultralytics import YOLO

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Elephant Watch API", version="1.0.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:8080", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables
detection_results = {
    "elephant_detected": False, 
    "detections": [], 
    "message": "Detection not started",
    "status": "stopped"
}
model = YOLO("yolov8n.pt")
camera = None
detection_active = False

async def run_detection():
    global camera, detection_active, detection_results
    
    try:
        # Initialize camera
        camera = cv2.VideoCapture(0, cv2.CAP_DSHOW)
        camera.set(3, 640)
        camera.set(4, 480)
        
        if not camera.isOpened():
            detection_results["message"] = "❌ Could not access camera"
            detection_results["status"] = "error"
            return
        
        detection_active = True
        detection_results["message"] = "🔍 Elephant detection active - Looking for elephants..."
        detection_results["status"] = "running"
        
        logger.info("Elephant detection started")
        
        while detection_active:
            ret, frame = camera.read()
            if not ret:
                await asyncio.sleep(0.1)
                continue
            
            # Run YOLO detection
            results = model(frame, verbose=False)
            elephant_found = False
            detections = []

            if results[0].boxes is not None:
                for box in results[0].boxes:
                    cls_id = int(box.cls[0])
                    cls_name = model.names[cls_id].lower()
                    
                    if cls_name == "elephant":
                        elephant_found = True
                        x1, y1, x2, y2 = map(int, box.xyxy[0])
                        confidence = float(box.conf[0])
                        
                        detections.append({
                            "class": cls_name,
                            "confidence": round(confidence, 2),
                            "bbox": [x1, y1, x2, y2]
                        })
            
            # Update global results
            detection_results = {
                "elephant_detected": elephant_found,
                "detections": detections,
                "message": f"🐘 Elephant detected! {len(detections)} found" if elephant_found else "No elephant detected",
                "status": "running"
            }
            
            await asyncio.sleep(0.1)  # ~10 FPS
            
    except Exception as e:
        logger.error(f"Detection error: {e}")
        detection_results["message"] = f"❌ Error: {str(e)}"
        detection_results["status"] = "error"
    finally:
        # Clean up
        if camera:
            camera.release()
        detection_active = False
        logger.info("Elephant detection stopped")

@app.get("/")
async def root():
    return {"message": "Elephant Watch API - Use /start-detection to begin"}

@app.get("/health")
async def health_check():
    return {"status": "ok", "detection_active": detection_active}

@app.get("/start-detection")
async def start_detection(background_tasks: BackgroundTasks):
    global detection_active
    if not detection_active:
        background_tasks.add_task(run_detection)
        return {"message": "✅ Elephant detection started", "status": "started"}
    return {"message": "⚠️ Detection already running", "status": "already_running"}

@app.get("/stop-detection")
async def stop_detection():
    global detection_active
    detection_active = False
    detection_results["status"] = "stopped"
    detection_results["message"] = "⏹️ Detection stopped"
    return {"message": "✅ Elephant detection stopped", "status": "stopped"}

@app.get("/detection-status")
async def get_detection_status():
    return detection_results

@app.get("/camera-status")
async def get_camera_status():
    test_cam = cv2.VideoCapture(0, cv2.CAP_DSHOW)
    is_working = test_cam.isOpened()
    test_cam.release()
    return {"camera_available": is_working}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, log_level="info")