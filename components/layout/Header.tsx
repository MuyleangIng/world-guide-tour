"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/countries", label: "Countries", shortLabel: "Countries" },
  { href: "/recommendations", label: "Recommendations", shortLabel: "Recs" },
  { href: "/local-tips", label: "Local Tips", shortLabel: "Tips" },
  { href: "/favorites", label: "Favorites", shortLabel: "Saved" },
  { href: "/planner", label: "Planner", shortLabel: "Planner" }
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop / tablet top navbar */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            WorldTrip Guide
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-neutral-700 md:flex">
            {navItems.map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "transition hover:text-black",
                    active ? "font-semibold text-black" : "text-neutral-600"
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/admin"
              className={[
                "border border-neutral-300 px-3 py-2 text-sm transition hover:border-black hover:bg-black hover:text-white",
                isActivePath(pathname, "/admin")
                  ? "border-black bg-black text-white"
                  : "text-neutral-700"
              ].join(" ")}
            >
              Admin
            </Link>
          </nav>
        </div>
      </header>

      {/* Mobile bottom navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] backdrop-blur md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "flex min-h-12 flex-col items-center justify-center rounded-xl px-1 py-2 text-[11px] font-medium transition",
                  active
                    ? "bg-black text-white"
                    : "text-neutral-500 hover:bg-neutral-100 hover:text-black"
                ].join(" ")}
              >
                <span className="text-base leading-none">
                  {item.href === "/countries" && "🌍"}
                  {item.href === "/recommendations" && "✨"}
                  {item.href === "/local-tips" && "💬"}
                  {item.href === "/favorites" && "♡"}
                  {item.href === "/planner" && "🗓️"}
                </span>
                <span className="mt-1 truncate">{item.shortLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}