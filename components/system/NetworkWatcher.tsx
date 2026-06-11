"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

async function checkConnection() {
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    return false;
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 4000);

  try {
    const response = await fetch("/api/health", {
      method: "GET",
      cache: "no-store",
      signal: controller.signal
    });

    return response.ok;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timeout);
  }
}

function getCurrentPath() {
  return `${window.location.pathname}${window.location.search}`;
}

export function NetworkWatcher() {
  const router = useRouter();
  const pathname = usePathname();
  const checkingRef = useRef(false);

  useEffect(() => {
    async function handleConnectionCheck() {
      if (checkingRef.current) return;

      checkingRef.current = true;

      try {
        const isOnline = await checkConnection();
        const currentPath = getCurrentPath();

        if (!isOnline && pathname !== "/offline") {
          sessionStorage.setItem("returnAfterOnline", currentPath);
          router.replace(`/offline?from=${encodeURIComponent(currentPath)}`);
          return;
        }

        if (isOnline && pathname === "/offline") {
          const params = new URLSearchParams(window.location.search);
          const from =
            params.get("from") ||
            sessionStorage.getItem("returnAfterOnline") ||
            "/";

          sessionStorage.removeItem("returnAfterOnline");
          router.replace(from);
        }
      } finally {
        checkingRef.current = false;
      }
    }

    function handleOffline() {
      const currentPath = getCurrentPath();

      if (currentPath !== "/offline") {
        sessionStorage.setItem("returnAfterOnline", currentPath);
        router.replace(`/offline?from=${encodeURIComponent(currentPath)}`);
      }
    }

    function handleOnline() {
      handleConnectionCheck();
    }

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    const interval = window.setInterval(handleConnectionCheck, 8000);

    handleConnectionCheck();

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
      window.clearInterval(interval);
    };
  }, [pathname, router]);

  return null;
}