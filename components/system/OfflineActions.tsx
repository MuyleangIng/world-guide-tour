"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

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

function getReturnPath() {
  const params = new URLSearchParams(window.location.search);

  return (
    params.get("from") ||
    sessionStorage.getItem("returnAfterOnline") ||
    "/"
  );
}

export function OfflineActions() {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(false);
  const [message, setMessage] = useState("Waiting for internet connection...");

  async function checkNow() {
    setIsChecking(true);
    setMessage("Checking connection...");

    const isOnline = await checkConnection();

    if (isOnline) {
      setMessage("Connection restored. Redirecting...");
      const returnPath = getReturnPath();
      sessionStorage.removeItem("returnAfterOnline");
      router.replace(returnPath);
      return;
    }

    setMessage("Still offline. Check your Wi-Fi or mobile data.");
    setIsChecking(false);
  }

  useEffect(() => {
    const interval = window.setInterval(checkNow, 5000);

    function handleOnline() {
      checkNow();
    }

    window.addEventListener("online", handleOnline);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
      <button
        type="button"
        onClick={checkNow}
        disabled={isChecking}
        className="bg-black px-5 py-3 text-sm font-medium text-white disabled:cursor-not-allowed disabled:bg-neutral-400"
      >
        {isChecking ? "Checking..." : "Check Again"}
      </button>

      <button
        type="button"
        onClick={() => window.location.reload()}
        className="border border-neutral-300 px-5 py-3 text-sm font-medium text-black hover:border-black"
      >
        Refresh Page
      </button>

      <p className="w-full text-center text-sm text-neutral-500 sm:mt-3">
        {message}
      </p>
    </div>
  );
}