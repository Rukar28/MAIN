import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff } from "lucide-react";

interface CameraFeedProps {
  isActive: boolean;
}

const CameraFeed = ({ isActive }: CameraFeedProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string>("");
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setHasPermission(true);
          setError("");
        }
      } catch (err) {
        setError("Camera access denied. Please enable camera permissions.");
        console.error("Error accessing camera:", err);
      }
    };

    if (isActive) {
      startCamera();
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isActive]);

  return (
    <div className="relative bg-card rounded-xl overflow-hidden border border-border shadow-lg">
      <div className="aspect-video bg-secondary/50 flex items-center justify-center">
        {isActive && !error ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-center p-8">
            {error ? (
              <>
                <CameraOff className="h-16 w-16 text-destructive mx-auto mb-4" />
                <p className="text-destructive">{error}</p>
              </>
            ) : (
              <>
                <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Click "Start Detection" to activate camera
                </p>
              </>
            )}
          </div>
        )}
      </div>
      
      {isActive && hasPermission && (
        <div className="absolute top-4 left-4">
          <div className="flex items-center gap-2 bg-destructive/90 backdrop-blur-sm px-3 py-2 rounded-lg">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="text-sm font-medium text-white">LIVE</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CameraFeed;
