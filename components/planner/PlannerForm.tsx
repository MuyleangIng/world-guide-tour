"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select } from "@/components/ui/Input";
import type { City, Country, Favorite, ItineraryDay, Place } from "@/lib/types";

type PlannerResponse = {
  title: string;
  source: "template" | "fallback";
  days: ItineraryDay[];
  notes: string;
};

type FavoriteWithPlace = Favorite & {
  place?: Place | null;
};

export function PlannerForm({
  countries,
  cities
}: {
  countries: Country[];
  cities: City[];
}) {
  const [country, setCountry] = useState(countries[0]?.slug ?? "");
  const [city, setCity] = useState("");
  const [days, setDays] = useState(3);
  const [budgetType, setBudgetType] = useState("normal");
  const [travelStyle, setTravelStyle] = useState("culture");
  const [interests, setInterests] = useState("food, history, temples");
  const [result, setResult] = useState<PlannerResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [favorites, setFavorites] = useState<FavoriteWithPlace[]>([]);
  const [selectedPlaceIds, setSelectedPlaceIds] = useState<string[]>([]);
  const [savedPlanUrl, setSavedPlanUrl] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetch("/api/favorites")
      .then((response) => response.json())
      .then((data: { favorites?: FavoriteWithPlace[] }) => {
        const items = data.favorites ?? [];
        setFavorites(items);
        setSelectedPlaceIds(
          items.map((favorite) => favorite.place_id).filter(Boolean)
        );
      })
      .catch(() => setFavorites([]));
  }, []);

  const countryCities = useMemo(() => {
    const selected = countries.find((item) => item.slug === country);
    return selected
      ? cities.filter((item) => item.country_id === selected.id)
      : cities;
  }, [cities, countries, country]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const response = await fetch("/api/planner", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        country,
        city,
        days,
        budgetType,
        travelStyle,
        interests: interests
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      })
    });

    const data = (await response.json()) as PlannerResponse;
    setResult(data);
    setIsLoading(false);
  }

  async function savePlan() {
    setIsSaving(true);
    const selectedCountry = countries.find((item) => item.slug === country);
    const selectedCity = cities.find((item) => item.slug === city);
    const response = await fetch("/api/plans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: result?.title || "WorldTrip Travel Plan",
        country_id: selectedCountry?.id,
        city_id: selectedCity?.id,
        days,
        budget_type: budgetType,
        travel_style: travelStyle,
        place_ids: selectedPlaceIds
      })
    });
    const data = (await response.json()) as { plan?: { id: string } };

    if (data.plan?.id) {
      const shareResponse = await fetch(`/api/plans/${data.plan.id}/share`, {
        method: "POST"
      });
      const shareData = (await shareResponse.json()) as {
        plan?: { share_slug?: string | null };
      };
      if (shareData.plan?.share_slug) {
        setSavedPlanUrl(`/plan/${shareData.plan.share_slug}`);
      }
    }
    setIsSaving(false);
  }

  function togglePlace(placeId: string) {
    setSelectedPlaceIds((current) =>
      current.includes(placeId)
        ? current.filter((id) => id !== placeId)
        : [...current, placeId]
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[26rem_1fr]">
      <form className="grid gap-4 border border-neutral-200 p-5" onSubmit={handleSubmit}>
        <Field label="Country">
          <Select
            value={country}
            onChange={(event) => {
              setCountry(event.target.value);
              setCity("");
            }}
          >
            {countries.map((item) => (
              <option key={item.id} value={item.slug}>
                {item.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="City">
          <Select value={city} onChange={(event) => setCity(event.target.value)}>
            <option value="">Any city</option>
            {countryCities.map((item) => (
              <option key={item.id} value={item.slug}>
                {item.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Days">
          <Input
            type="number"
            min={1}
            max={14}
            value={days}
            onChange={(event) => setDays(Number(event.target.value))}
          />
        </Field>
        <Field label="Budget">
          <Select
            value={budgetType}
            onChange={(event) => setBudgetType(event.target.value)}
          >
            <option value="budget">Budget</option>
            <option value="normal">Normal</option>
            <option value="premium">Premium</option>
          </Select>
        </Field>
        <Field label="Style">
          <Select
            value={travelStyle}
            onChange={(event) => setTravelStyle(event.target.value)}
          >
            <option value="culture">Culture</option>
            <option value="city">City</option>
            <option value="coast">Coast</option>
            <option value="history">History</option>
            <option value="food">Food</option>
          </Select>
        </Field>
        <Field label="Interests">
          <Input
            value={interests}
            onChange={(event) => setInterests(event.target.value)}
            placeholder="food, history, nature"
          />
        </Field>
        <div className="grid gap-2">
          <p className="text-sm font-medium">Favorite places</p>
          <div className="grid max-h-48 gap-2 overflow-auto border border-neutral-200 p-3">
            {favorites.length ? (
              favorites.map((favorite) => (
                <label
                  key={favorite.id}
                  className="flex items-center gap-2 text-sm text-neutral-700"
                >
                  <input
                    type="checkbox"
                    checked={selectedPlaceIds.includes(favorite.place_id)}
                    onChange={() => togglePlace(favorite.place_id)}
                  />
                  <span>{favorite.place?.name || favorite.place_id}</span>
                </label>
              ))
            ) : (
              <p className="text-sm text-neutral-500">
                Add places to favorites, then build a plan from them here.
              </p>
            )}
          </div>
        </div>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Planning..." : "Build schedule"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          disabled={isSaving || !result}
          onClick={savePlan}
        >
          {isSaving ? "Saving..." : "Save and share plan"}
        </Button>
        {savedPlanUrl ? (
          <a
            href={savedPlanUrl}
            className="text-sm font-medium underline underline-offset-4"
          >
            Open shared plan
          </a>
        ) : null}
      </form>

      <section className="border border-neutral-200 p-5">
        {result ? (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              {result.source === "template" ? "Template match" : "Fallback plan"}
            </p>
            <h2 className="mt-2 text-2xl font-semibold">{result.title}</h2>
            <p className="mt-2 text-sm text-neutral-600">{result.notes}</p>
            <ol className="mt-6 grid gap-4">
              {result.days.map((day) => (
                <li key={day.day} className="border-t border-neutral-200 pt-4">
                  <h3 className="text-lg font-semibold">Day {day.day}</h3>
                  <div className="mt-3 grid gap-3 text-sm leading-6 text-neutral-700">
                    <p>
                      <span className="font-medium text-black">Morning: </span>
                      {day.morning}
                    </p>
                    <p>
                      <span className="font-medium text-black">Afternoon: </span>
                      {day.afternoon}
                    </p>
                    <p>
                      <span className="font-medium text-black">Evening: </span>
                      {day.evening}
                    </p>
                    {day.notes ? <p>{day.notes}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <div className="flex min-h-96 flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Planner output
            </p>
            <h2 className="mt-2 text-2xl font-semibold">
              Your schedule appears here
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-neutral-600">
              Pick a country, optional city, trip length, budget, style, and
              interests. The planner will use a matching template first and a
              static fallback when no template exists.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
