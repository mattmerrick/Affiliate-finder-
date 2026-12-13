"use client";

import { useMemo, useState } from "react";
import { affiliatePrograms } from "@/data/affiliatePrograms";
import { countByCategory, filterAndSortPrograms } from "@/lib/filterPrograms";
import type { ProgramCategory, ProgramFilters } from "@/lib/types";
import { FilterSidebar } from "./FilterSidebar";
import { ProgramCard } from "./ProgramCard";

const DEFAULT_FILTERS: ProgramFilters = {
  search: "",
  categories: new Set(),
  recurringOnly: false,
  minCommission: null,
  sort: "commission-high",
};

export function ProgramDirectory() {
  const [filters, setFilters] = useState<ProgramFilters>(DEFAULT_FILTERS);

  const categoryCounts = useMemo(
    () => countByCategory(affiliatePrograms),
    [],
  );

  const filtered = useMemo(
    () => filterAndSortPrograms(affiliatePrograms, filters),
    [filters],
  );

  const updateFilters = (partial: Partial<ProgramFilters>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  };

  const toggleCategory = (category: ProgramCategory) => {
    setFilters((prev) => {
      const categories = new Set(prev.categories);
      if (categories.has(category)) categories.delete(category);
      else categories.add(category);
      return { ...prev, categories };
    });
  };

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <FilterSidebar
        filters={filters}
        categoryCounts={categoryCounts}
        onChange={updateFilters}
        onToggleCategory={toggleCategory}
        onClear={clearFilters}
      />

      <section>
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm text-ink-600">
            Showing{" "}
            <span className="font-semibold text-ink-900">{filtered.length}</span>{" "}
            of {affiliatePrograms.length} programs
          </p>
          <p className="rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-900">
            Sample data — confirm terms on each program site
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-ink-300 bg-white px-6 py-16 text-center">
            <p className="font-medium text-ink-800">No programs match</p>
            <p className="mt-1 text-sm text-ink-500">
              Try clearing filters or broadening your search.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 text-sm font-medium text-brand hover:text-brand-dark"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-2">
            {filtered.map((program) => (
              <li key={program.id}>
                <ProgramCard program={program} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}