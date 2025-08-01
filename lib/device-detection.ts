import { headers } from "next/headers";
import { useState, useEffect } from "react";

export async function isMobileDevice(): Promise<boolean> {
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";

  const mobileRegex =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
  return mobileRegex.test(userAgent);
}

export async function getDeviceType(): Promise<"mobile" | "desktop"> {
  return (await isMobileDevice()) ? "mobile" : "desktop";
}

// Client-side hook for device detection
export function useDeviceDetection() {
  const [isMobile, setIsMobile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent;
      const mobileRegex =
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
      const isMobileDevice = mobileRegex.test(userAgent);
      setIsMobile(isMobileDevice);
      setIsLoading(false);
    };

    checkMobile();
  }, []);

  return { isMobile, isLoading };
}
