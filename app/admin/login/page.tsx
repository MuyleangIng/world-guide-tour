import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Admin Login"
};

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-12 text-black">
      <section className="w-full max-w-md border border-neutral-200 p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          WorldTrip Guide
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Admin login</h1>
        <p className="mt-3 text-sm leading-6 text-neutral-600">
          Use the default local credentials or set ADMIN_EMAIL and
          ADMIN_PASSWORD.
        </p>
        <div className="mt-6">
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
