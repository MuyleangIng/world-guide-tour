import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 py-16">
      <p className="text-sm font-medium uppercase tracking-wide text-neutral-500">
        404
      </p>
      <h1 className="mt-3 text-4xl font-semibold">Page not found</h1>
      <p className="mt-4 text-neutral-600">
        This travel page is not in the guide yet.
      </p>
      <Link
        href="/countries"
        className="mt-8 inline-flex w-fit items-center justify-center border border-black bg-black px-5 py-3 text-sm font-medium text-white hover:bg-neutral-800"
      >
        Browse countries
      </Link>
    </main>
  );
}
