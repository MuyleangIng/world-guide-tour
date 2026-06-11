import { ButtonLink } from "@/components/ui/Button";

export function EmptyState({
  title,
  description,
  href,
  action
}: {
  title: string;
  description: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="border border-dashed border-neutral-300 px-5 py-10 text-center">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-neutral-600">
        {description}
      </p>
      {href && action ? (
        <ButtonLink href={href} className="mt-5">
          {action}
        </ButtonLink>
      ) : null}
    </div>
  );
}
