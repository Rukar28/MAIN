import { useState, useCallback } from "react";
import CameraFeed from "@/components/CameraFeed";
import NotificationPanel, { Message } from "@/components/NotificationPanel";
import StatusPanel from "@/components/StatusPanel";
import { Button } from "@/components/ui/button";
import { useWebSocket } from "@/hooks/useWebSocket";
import { PlayCircle, StopCircle } from "lucide-react";

const Detection = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectionCount, setDetectionCount] = useState(0);

  const handleMessage = useCallback((data: { type: string; message: string }) => {
    const newMessage: Message = {
      id: `${Date.now()}-${Math.random()}`,
      type: data.type as "alert" | "info" | "success",
      message: data.message,
      timestamp: new Date(),
    };

    setMessages((prev) => [newMessage, ...prev].slice(0, 50)); // Keep last 50 messages
    
    if (data.type === "alert") {
      setDetectionCount((prev) => prev + 1);
    }
  }, []);

  const { isConnected, connect, disconnect, startDetection, stopDetection } = useWebSocket(handleMessage);

  const handleStartDetection = () => {
    setIsDetecting(true);
    connect();
    // Start detection after connection is established
    setTimeout(() => {
      startDetection();
    }, 1000);
  };

  const handleStopDetection = () => {
    setIsDetecting(false);
    stopDetection();
    disconnect();
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main camera and controls */}
          <div className="lg:col-span-2 space-y-6">
            <CameraFeed isActive={isDetecting} />
            
            <div className="flex gap-4">
              {!isDetecting ? (
                <Button
                  onClick={handleStartDetection}
                  size="lg"
                  className="flex-1 bg-gradient-primary hover:opacity-90 transition-opacity"
                >
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Start Detection
                </Button>
              ) : (
                <Button
                  onClick={handleStopDetection}
                  size="lg"
                  variant="destructive"
                  className="flex-1"
                >
                  <StopCircle className="mr-2 h-5 w-5" />
                  Stop Detection
                </Button>
              )}
            </div>

            <StatusPanel
              isConnected={isConnected}
              isDetecting={isDetecting}
              detectionCount={detectionCount}
            />
          </div>

          {/* Notification panel */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-6">
              <NotificationPanel messages={messages} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Detection;
