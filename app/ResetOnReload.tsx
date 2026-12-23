"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ResetOnReload() {
  const router = useRouter();

  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (nav?.type === "reload" && window.location.search) {
      router.replace("/");
    }
  }, [router]);

  return null;
}