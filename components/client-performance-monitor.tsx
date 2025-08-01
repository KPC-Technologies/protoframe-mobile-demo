"use client";

import dynamic from "next/dynamic";

// Dynamically import performance monitor to reduce initial bundle
const PerformanceMonitor = dynamic(
  () => import("@/components/performance-monitor"),
  {
    ssr: false,
    loading: () => null,
  }
);

export default function ClientPerformanceMonitor() {
  return <PerformanceMonitor />;
}
