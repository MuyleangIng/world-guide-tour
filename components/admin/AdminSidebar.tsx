import Link from "next/link";

const adminLinks = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/countries", label: "Countries" },
  { href: "/admin/regions", label: "Regions" },
  { href: "/admin/cities", label: "Cities" },
  { href: "/admin/places", label: "Places" },
  { href: "/admin/recommendations", label: "Recommendations" },
  { href: "/admin/itineraries", label: "Itineraries" },
  { href: "/admin/local-tips", label: "Local Tips" },
  { href: "/admin/scraper", label: "AI Scraper" },
  { href: "/admin/scraper/drafts", label: "Draft Review" }
];

export function AdminSidebar() {
  return (
    <aside className="bg-black px-4 py-5 text-white lg:min-h-screen lg:w-64">
      <Link href="/admin" className="block text-lg font-semibold">
        WorldTrip Admin
      </Link>
      <nav className="mt-6 grid gap-1 text-sm">
        {adminLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-3 py-2 text-neutral-200 hover:bg-white hover:text-black"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
