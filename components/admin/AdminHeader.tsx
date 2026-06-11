import { Button } from "@/components/ui/Button";

export function AdminHeader({ title }: { title: string }) {
  return (
    <header className="flex flex-col gap-4 border-b border-neutral-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Admin
        </p>
        <h1 className="text-2xl font-semibold">{title}</h1>
      </div>
      <form action="/api/admin/logout" method="post">
        <Button variant="secondary" type="submit">
          Logout
        </Button>
      </form>
    </header>
  );
}
