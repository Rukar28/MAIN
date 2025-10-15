#!/usr/bin/env python3
"""
Simple script to run the elephant detection server
"""
import uvicorn
import sys
import os

if __name__ == "__main__":
    print("🐘 Starting Elephant Watch Backend...")
    print("📍 Backend will be available at: http://localhost:8000")
    print("🔌 WebSocket endpoint: ws://localhost:8000/ws")
    print("📊 Health check: http://localhost:8000/health")
    print("\nPress Ctrl+C to stop the server")
    
    try:
        uvicorn.run(
            "main:app",
            host="0.0.0.0",
            port=8000,
            reload=True,
            log_level="info"
        )
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"❌ Server error: {e}")
        sys.exit(1)

