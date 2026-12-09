"use client";
// © 2026 Riadh MNASRI. MIT License.
import { useEffect } from "react";

// Registers the service worker that makes the site installable and readable offline.
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  }, []);
  return null;
}
