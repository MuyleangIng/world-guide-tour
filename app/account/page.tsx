import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Account"
};

export default function AccountPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <SectionHeading
        eyebrow="Session account"
        title="Your WorldTrip workspace"
        description="Favorites and plans work for this browser session. Google login can attach them to an account later."
      />
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink href="/account/favorites">Session favorites</ButtonLink>
        <ButtonLink href="/account/plans" variant="secondary">
          Session plans
        </ButtonLink>
      </div>
    </main>
  );
}
