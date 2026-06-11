"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type SearchResult = {
  title: string;
  type: "country" | "city" | "place" | "recommendation";
  href: string;
  summary?: string;
};

export function SearchBar({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<SearchResult[]>([]);

  const trimmedQuery = useMemo(() => query.trim(), [query]);

  useEffect(() => {
    if (trimmedQuery.length < 2) {
      return;
    }

    const controller = new AbortController();

    fetch(`/api/search?q=${encodeURIComponent(trimmedQuery)}`, {
      signal: controller.signal
    })
      .then((response) => response.json())
      .then((data: { results?: SearchResult[] }) => {
        setResults(data.results ?? []);
      })
      .catch((error) => {
        if (error instanceof Error && error.name !== "AbortError") {
          setResults([]);
        }
      })

    return () => controller.abort();
  }, [trimmedQuery]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (results[0]) {
      window.location.href = results[0].href;
      return;
    }
    if (trimmedQuery) {
      window.location.href = `/countries?q=${encodeURIComponent(trimmedQuery)}`;
    }
  }

  return (
    <div className="relative w-full max-w-2xl">
      <form className="flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
        <Input
          aria-label="Search country, city, or place"
          placeholder="Search country, city, or place"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Button type="submit" className="sm:w-32">
          Search
        </Button>
      </form>
      {trimmedQuery.length >= 2 ? (
        <div className="absolute z-20 mt-2 w-full border border-neutral-200 bg-white">
          {results.length ? (
            <ul className="divide-y divide-neutral-100">
              {results.map((result) => (
                <li key={`${result.type}-${result.href}`}>
                  <Link
                    href={result.href}
                    className="block px-4 py-3 hover:bg-neutral-50"
                  >
                    <span className="text-sm font-medium">{result.title}</span>
                    <span className="ml-2 text-xs uppercase text-neutral-500">
                      {result.type}
                    </span>
                    {result.summary ? (
                      <p className="mt-1 line-clamp-1 text-xs text-neutral-600">
                        {result.summary}
                      </p>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-3 text-sm text-neutral-600">
              No matches yet.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
