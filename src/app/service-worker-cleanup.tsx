"use client";

import { useEffect } from "react";

export default function ServiceWorkerCleanup() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    void navigator.serviceWorker.getRegistrations().then(async (registrations) => {
      const staleRegistrations = registrations.filter((registration) => {
        const worker =
          registration.active ?? registration.waiting ?? registration.installing;
        if (!worker) return false;

        const workerUrl = new URL(worker.scriptURL);
        return (
          workerUrl.origin === window.location.origin &&
          workerUrl.pathname === "/sw.js"
        );
      });

      const unregistered = await Promise.all(
        staleRegistrations.map((registration) => registration.unregister()),
      );

      if (unregistered.some(Boolean)) window.location.reload();
    });
  }, []);

  return null;
}
