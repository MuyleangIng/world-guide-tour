import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
        <p>WorldTrip Guide. Explore every country. Plan every trip.</p>
        <div className="flex gap-4">
          <Link href="/countries" className="hover:text-black">
            Countries
          </Link>
          <Link href="/planner" className="hover:text-black">
            Planner
          </Link>
          <Link href="/admin/login" className="hover:text-black">
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
