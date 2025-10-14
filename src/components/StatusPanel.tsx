import { Activity, Wifi, WifiOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface StatusPanelProps {
  isConnected: boolean;
  isDetecting: boolean;
  detectionCount: number;
}

const StatusPanel = ({ isConnected, isDetecting, detectionCount }: StatusPanelProps) => {
  return (
    <div className="bg-card rounded-xl border border-border p-4">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-2">
          {isConnected ? (
            <Wifi className="h-5 w-5 text-success" />
          ) : (
            <WifiOff className="h-5 w-5 text-muted-foreground" />
          )}
          <span className="text-sm text-foreground">
            {isConnected ? "Connected to server" : "Disconnected"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          <span className="text-sm text-foreground">Status:</span>
          <Badge variant={isDetecting ? "default" : "secondary"}>
            {isDetecting ? "Detecting" : "Idle"}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Detections:</span>
          <span className="text-lg font-bold text-primary">{detectionCount}</span>
        </div>
      </div>
    </div>
  );
};

export default StatusPanel;
