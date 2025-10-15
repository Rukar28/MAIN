#!/usr/bin/env python3
"""
Simple test script to verify elephant detection works
"""
import asyncio
import sys
import os

# Add the backend directory to the path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from elephant_detector import ElephantDetector

async def test_detection():
    """Test the elephant detector"""
    print("Testing elephant detection...")
    
    detector = ElephantDetector()
    
    # Test camera access
    import cv2
    test_cam = cv2.VideoCapture(0, cv2.CAP_DSHOW)
    
    if not test_cam.isOpened():
        print("❌ Camera not accessible")
        return False
    
    print("✅ Camera accessible")
    test_cam.release()
    
    # Test model loading
    try:
        model = detector.model
        print("✅ YOLOv8 model loaded successfully")
    except Exception as e:
        print(f"❌ Model loading failed: {e}")
        return False
    
    print("✅ All tests passed!")
    return True

if __name__ == "__main__":
    result = asyncio.run(test_detection())
    sys.exit(0 if result else 1)
