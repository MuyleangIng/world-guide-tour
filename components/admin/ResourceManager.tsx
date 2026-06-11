"use client";

import { FormEvent, useMemo, useState } from "react";
import { AdminTable, type TableRow } from "@/components/admin/AdminTable";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Field, Input, Select, Textarea } from "@/components/ui/Input";
import type { AdminResourceConfig } from "@/lib/resource-config";

type Option = {
  id: string;
  label: string;
};

type OptionSets = {
  countries: Option[];
  regions: Option[];
  cities: Option[];
  places: Option[];
};

function emptyValueForField(fieldName: string) {
  if (fieldName === "days") {
    return 1;
  }
  if (fieldName === "rank" || fieldName === "is_featured" || fieldName === "is_published") {
    return 0;
  }
  if (fieldName === "plan_json") {
    return '[{"day":1,"morning":"","afternoon":"","evening":""}]';
  }
  return "";
}

function makeBlank(config: AdminResourceConfig): TableRow {
  return {
    id: "",
    ...Object.fromEntries(
      config.fields.map((field) => [field.name, emptyValueForField(field.name)])
    )
  };
}

export function ResourceManager({
  config,
  initialItems,
  options
}: {
  config: AdminResourceConfig;
  initialItems: TableRow[];
  options: OptionSets;
}) {
  const [items, setItems] = useState<TableRow[]>(initialItems);
  const [editing, setEditing] = useState<TableRow>(() => makeBlank(config));
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) {
      return items;
    }

    return items.filter((item) =>
      Object.values(item).some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(query)
      )
    );
  }, [items, search]);

  function updateField(name: string, value: string) {
    setEditing((current) => ({
      ...current,
      [name]: value
    }));
  }

  async function refresh() {
    const response = await fetch(`/api/admin/${config.slug}`);
    const data = (await response.json()) as { items?: TableRow[] };
    setItems(data.items ?? []);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    const isUpdate = Boolean(editing.id);
    const response = await fetch(
      `/api/admin/${config.slug}${isUpdate ? `?id=${editing.id}` : ""}`,
      {
        method: isUpdate ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing)
      }
    );

    setIsSubmitting(false);

    if (!response.ok) {
      setMessage("Save failed. Check required fields and try again.");
      return;
    }

    await refresh();
    setEditing(makeBlank(config));
    setMessage(isUpdate ? "Updated." : "Created.");
  }

  async function handleDelete(row: TableRow) {
    const response = await fetch(`/api/admin/${config.slug}?id=${row.id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      setMessage("Delete failed.");
      return;
    }

    await refresh();
    setMessage("Deleted.");
  }

  function renderInput(field: AdminResourceConfig["fields"][number]) {
    const value = String(editing[field.name] ?? "");

    if (field.type === "textarea") {
      return (
        <Textarea
          value={value}
          onChange={(event) => updateField(field.name, event.target.value)}
          required={field.required}
          placeholder={field.placeholder}
        />
      );
    }

    if (field.type === "select") {
      const selectOptions = field.optionsKey ? options[field.optionsKey] : null;
      return (
        <Select
          value={value}
          onChange={(event) => updateField(field.name, event.target.value)}
          required={field.required}
        >
          <option value="">None</option>
          {selectOptions
            ? selectOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))
            : [
                <option key="0" value="0">
                  No
                </option>,
                <option key="1" value="1">
                  Yes
                </option>
              ]}
        </Select>
      );
    }

    return (
      <Input
        type={field.type === "number" ? "number" : "text"}
        value={value}
        onChange={(event) => updateField(field.name, event.target.value)}
        required={field.required}
        placeholder={field.placeholder}
        step={field.name === "latitude" || field.name === "longitude" ? "any" : undefined}
      />
    );
  }

  return (
    <div className="grid gap-8">
      <section className="grid gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm leading-6 text-neutral-600">
              {config.description}
            </p>
            {message ? (
              <p className="mt-2 text-sm font-medium text-neutral-700">
                {message}
              </p>
            ) : null}
          </div>
          <Input
            className="sm:max-w-xs"
            placeholder="Search admin content"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        {filteredItems.length ? (
          <AdminTable
            rows={filteredItems}
            columns={config.columns}
            primaryLabel={config.primaryLabel}
            onEdit={(row) => {
              setEditing(row);
              setMessage("Editing existing item.");
            }}
            onDelete={handleDelete}
          />
        ) : (
          <EmptyState
            title="No records found"
            description="Create the first record with the form below."
          />
        )}
      </section>

      <section className="border border-neutral-200 bg-white p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-semibold">
            {editing.id ? "Edit record" : "Create record"}
          </h2>
          {editing.id ? (
            <Button
              type="button"
              variant="secondary"
              onClick={() => setEditing(makeBlank(config))}
            >
              Cancel edit
            </Button>
          ) : null}
        </div>
        <form className="mt-5 grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            {config.fields.map((field) => (
              <Field key={field.name} label={field.label}>
                {renderInput(field)}
              </Field>
            ))}
          </div>
          <Button type="submit" disabled={isSubmitting} className="w-fit">
            {isSubmitting ? "Saving..." : editing.id ? "Update" : "Create"}
          </Button>
        </form>
      </section>
    </div>
  );
}
