import Link from "next/link";
import { OfflineActions } from "@/components/system/OfflineActions";

export const metadata = {
  title: "Connection Lost | WorldTrip Guide",
  description: "Your internet connection was lost. Reconnect to continue."
};

export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100 text-4xl">
        📡
      </div>

      <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
        Connection Lost
      </p>

      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-black md:text-5xl">
        You are offline
      </h1>

      <p className="mt-5 max-w-xl text-base leading-7 text-neutral-600">
        Your Wi-Fi or internet connection seems unavailable. WorldTrip Guide
        will automatically bring you back when the connection is restored.
      </p>

      <OfflineActions />

      <div className="mt-10 border-t border-neutral-200 pt-6 text-sm text-neutral-500">
        <p>Try checking your Wi-Fi, mobile data, or VPN connection.</p>

        <Link href="/" className="mt-3 inline-block text-black underline">
          Go to homepage
        </Link>
      </div>
    </main>
  );
}