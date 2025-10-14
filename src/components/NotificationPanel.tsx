import { AlertTriangle, CheckCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  type: "alert" | "info" | "success";
  message: string;
  timestamp: Date;
}

interface NotificationPanelProps {
  messages: Message[];
}

const NotificationPanel = ({ messages }: NotificationPanelProps) => {
  const getIcon = (type: string) => {
    switch (type) {
      case "alert":
        return <AlertTriangle className="h-5 w-5 text-warning" />;
      case "success":
        return <CheckCircle className="h-5 w-5 text-success" />;
      default:
        return <Info className="h-5 w-5 text-primary" />;
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case "alert":
        return "bg-warning/10 border-warning/20";
      case "success":
        return "bg-success/10 border-success/20";
      default:
        return "bg-primary/10 border-primary/20";
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-4 h-full flex flex-col">
      <h3 className="text-lg font-semibold mb-4 text-foreground">Live Alerts</h3>
      
      <div className="flex-1 overflow-y-auto space-y-3">
        {messages.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <Info className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No alerts yet. Start detection to begin monitoring.</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "p-3 rounded-lg border animate-in slide-in-from-top-2 duration-300",
                getBgColor(msg.type)
              )}
            >
              <div className="flex items-start gap-3">
                {getIcon(msg.type)}
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{msg.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {msg.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;
export type { Message };
