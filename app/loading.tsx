import Phone from "@/components/phone";
import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <Phone>
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        {/* Loading Content */}
        <div className="text-center space-y-6">
          {/* Logo/Brand */}
          <div className="space-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl mx-auto flex items-center justify-center">
              <div className="w-8 h-8 bg-primary rounded-lg"></div>
            </div>
            <h1 className="text-xl font-semibold text-foreground">
              ProtoFrame
            </h1>
            <p className="text-sm text-muted-foreground">
              Loading your experience...
            </p>
          </div>

          {/* Loading Animation */}
          <div className="flex items-center justify-center space-x-2">
            <Loader2 className="w-5 h-5 text-primary animate-spin" />
            <span className="text-sm text-muted-foreground">
              Preparing content
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full animate-pulse"
              style={{ width: "60%" }}
            ></div>
          </div>

          {/* Loading Dots */}
          <div className="flex items-center justify-center space-x-1">
            <div
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: "0ms" }}
            ></div>
            <div
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: "150ms" }}
            ></div>
            <div
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: "300ms" }}
            ></div>
          </div>
        </div>

        {/* Background Animation */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-[200px] h-[200px] bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-full blur-2xl animate-pulse"></div>
          <div
            className="absolute bottom-1/4 right-1/3 w-[150px] h-[150px] bg-gradient-to-r from-purple-500/10 to-primary/10 rounded-full blur-2xl animate-pulse"
            style={{ animationDelay: "-1s" }}
          ></div>
        </div>
      </div>
    </Phone>
  );
}
