import { Users, Smartphone, Share2, Camera } from "lucide-react"
import QRCodeSVG from "react-qr-code"

export default function ConnectPage() {
  return (
    <div className="h-full bg-background overflow-y-auto modern-scrollbar">
      {/* Header */}
      <div className="bg-card px-4 py-3 border-b border-border">
        <h1 className="text-2xl font-bold text-foreground">Connect</h1>
      </div>

      {/* Connect Options */}
      <div className="p-4">
        {/* My QR Code */}
        <div className="bg-card rounded-xl p-6 shadow-sm mb-6 border border-border">
          <h2 className="text-lg font-semibold text-center mb-4 text-foreground">My QR Code</h2>
          <div className="flex justify-center mb-4">
            <div className="bg-white p-3 rounded-lg border-2 border-border">
              <QRCodeSVG
                value="https://example.com/profile/123"
                size={180}
                bgColor="#ffffff"
                fgColor="#000000"
                level="M"
              />
            </div>
          </div>
          <p className="text-sm text-muted-foreground text-center">Let others scan your code to connect with you</p>
        </div>

        {/* Other Connection Methods */}
        <h3 className="text-lg font-semibold mb-4 text-foreground">Other Ways to Connect</h3>

        <div className="grid grid-cols-2 gap-4">
          <button className="bg-card p-4 rounded-xl flex flex-col items-center justify-center border border-border hover:bg-secondary/50 transition-colors">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
              <Smartphone className="w-6 h-6 text-primary" />
            </div>
            <span className="font-medium text-sm text-foreground">NFC Tap</span>
            <span className="text-xs text-muted-foreground mt-1">Tap phones to connect</span>
          </button>

          <button className="bg-card p-4 rounded-xl flex flex-col items-center justify-center border border-border hover:bg-secondary/50 transition-colors">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
              <Share2 className="w-6 h-6 text-primary" />
            </div>
            <span className="font-medium text-sm text-foreground">Share Link</span>
            <span className="text-xs text-muted-foreground mt-1">Send via message</span>
          </button>

          <button className="bg-card p-4 rounded-xl flex flex-col items-center justify-center border border-border hover:bg-secondary/50 transition-colors">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
              <Camera className="w-6 h-6 text-primary" />
            </div>
            <span className="font-medium text-sm text-foreground">Scan Code</span>
            <span className="text-xs text-muted-foreground mt-1">Scan someone's code</span>
          </button>

          <button className="bg-card p-4 rounded-xl flex flex-col items-center justify-center border border-border hover:bg-secondary/50 transition-colors">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <span className="font-medium text-sm text-foreground">Nearby</span>
            <span className="text-xs text-muted-foreground mt-1">Find people nearby</span>
          </button>
        </div>
      </div>
    </div>
  )
}
