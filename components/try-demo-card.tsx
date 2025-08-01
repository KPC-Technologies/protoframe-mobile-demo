"use client";

import {
  QrCode,
  ExternalLink,
  Share2,
  Check,
  Loader2,
  Home,
  MapPin,
} from "lucide-react";
import QRCodeSVG from "react-qr-code";
import { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function TryDemoCard() {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [loading, setLoading] = useState({ signup: false, share: false });
  const [useCurrentPage, setUseCurrentPage] = useState(false);
  const [demoUrl, setDemoUrl] = useState("https://example.com");
  const pathname = usePathname();

  // Update demo URL when pathname changes or toggle changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      const baseUrl = window.location.origin;
      const currentUrl = baseUrl + pathname;
      setDemoUrl(useCurrentPage ? currentUrl : baseUrl);
    }
  }, [pathname, useCurrentPage]);

  const handleShare = async () => {
    setLoading((prev) => ({ ...prev, share: true }));

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Try This Mobile Demo",
          text: "Check out this mobile app demo",
          url: demoUrl,
        });
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      } catch (error) {
        // User cancelled or error occurred, fall back to copy
        handleCopy();
      }
    } else {
      // Fallback to copy to clipboard
      handleCopy();
    }

    setLoading((prev) => ({ ...prev, share: false }));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(demoUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const handleSignUp = () => {
    setLoading((prev) => ({ ...prev, signup: true }));

    // Simulate a brief loading state before opening the link
    setTimeout(() => {
      // In a real app, this would navigate to the actual ProtoFrame signup
      window.open("https://protoframe.app/?utm=registered", "_blank");
      setLoading((prev) => ({ ...prev, signup: false }));
    }, 500);
  };

  return (
    <div className="card-interactive-layered rounded-xl p-6 relative w-full mx-auto">
      {/* Toggle in upper right */}
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setUseCurrentPage(!useCurrentPage)}
          className="group relative p-2 bg-background/50 backdrop-blur-sm border border-border rounded-lg text-muted-foreground hover:text-foreground hover:bg-background/80 transition-all duration-200"
          title={
            useCurrentPage ? "Switch to home page" : "Switch to current page"
          }
        >
          {useCurrentPage ? (
            <MapPin className="w-4 h-4" />
          ) : (
            <Home className="w-4 h-4" />
          )}

          {/* Hover tooltip */}
          <div className="absolute bottom-full right-0 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
            {useCurrentPage
              ? "Toggle to display QR code based on home page"
              : "Toggle to display QR code based on current page"}
            <div className="absolute top-full right-3 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
          </div>
        </button>
      </div>

      <div className="flex items-center space-x-4 mb-4">
        <div className="w-12 h-12 bg-indigo-500/10 rounded-full flex items-center justify-center">
          <QrCode className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div>
          <h3 className="font-semibold text-lg text-foreground">
            Try This Demo
          </h3>
          <p className="text-sm text-muted-foreground">
            Scan to open on mobile
          </p>
        </div>
      </div>
      <p className="text-sm text-foreground/80 mb-6">
        Scan this QR code with your mobile device to experience the full mobile
        app on your phone.
      </p>

      {/* QR Code - Responsive to both width and height with min/max constraints */}
      <div className="flex justify-center mb-4">
        <div className="bg-white p-4 rounded-lg border-2 border-border">
          <QRCodeSVG
            value={demoUrl}
            bgColor="#ffffff"
            fgColor="#000000"
            level="M"
            style={{
              height: "min(max(15vh, 120px), min(25vw, 200px))",
              width: "min(max(15vh, 120px), min(25vw, 200px))",
              maxWidth: "100%",
              maxHeight: "100%",
            }}
          />
        </div>
      </div>

      {/* Info Text - Moved below QR code */}
      <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground mb-6">
        <ExternalLink className="w-3 h-3" />
        <span>
          {useCurrentPage
            ? `Opens ${
                pathname === "/" ? "home page" : `this page (${pathname})`
              } on any device`
            : "Opens the demo app home page on any device"}
        </span>
      </div>

      {/* CTA Buttons */}
      <div className="space-y-3">
        {/* Side by Side CTAs */}
        <div className="flex space-x-3">
          {/* ProtoFrame Sign Up Button */}
          <button
            onClick={handleSignUp}
            disabled={loading.signup}
            className="group flex-1 relative overflow-hidden bg-[#655ee7] hover:bg-[#5a52e0] active:bg-[#4f47d9] text-white py-3.5 px-5 rounded-xl transition-all duration-300 font-semibold text-sm shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 focus:outline-none focus:ring-2 focus:ring-[#655ee7]/50 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
            aria-label="Sign up for ProtoFrame"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out" />
            <div className="relative flex items-center justify-center space-x-2.5">
              {loading.signup ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Image
                    src="/images/protoframe-icon.png"
                    alt=""
                    width={18}
                    height={18}
                    className="flex-shrink-0 drop-shadow-sm"
                    aria-hidden="true"
                  />
                  <span className="truncate">Sign Up</span>
                </>
              )}
            </div>
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            disabled={loading.share}
            className="group flex-1 relative bg-[#1c1f27] hover:bg-[#252932] active:bg-[#2e333d] dark:bg-[#1c1f27] dark:hover:bg-[#252932] dark:active:bg-[#2e333d] text-white py-3.5 px-5 rounded-xl transition-all duration-300 text-sm font-medium shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 focus:outline-none focus:ring-2 focus:ring-[#1c1f27]/50 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
            aria-label="Share demo link"
          >
            <div className="flex items-center justify-center space-x-2.5">
              {loading.share ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : shared ? (
                <>
                  <Check className="w-4 h-4 flex-shrink-0 text-emerald-400" />
                  <span className="truncate text-emerald-400 font-medium">
                    Shared!
                  </span>
                </>
              ) : copied ? (
                <>
                  <Check className="w-4 h-4 flex-shrink-0 text-emerald-400" />
                  <span className="truncate text-emerald-400 font-medium">
                    Copied!
                  </span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 flex-shrink-0 group-hover:rotate-12 transition-transform duration-200" />
                  <span className="truncate">Share</span>
                </>
              )}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
