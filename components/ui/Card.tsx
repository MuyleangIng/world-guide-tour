import type { ReactNode } from "react";

export function Card({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`border border-neutral-200 bg-white p-5 ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow?: string;
  title: string;
  description?: string | null;
}) {
  return (
    <div className="mb-6 max-w-3xl">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 text-2xl font-semibold tracking-normal sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-6 text-neutral-600 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
