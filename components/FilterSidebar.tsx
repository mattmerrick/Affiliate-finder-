"use client";

import type { ProgramCategory, ProgramFilters, SortOption } from "@/lib/types";
import { PROGRAM_CATEGORIES } from "@/lib/types";

interface FilterSidebarProps {
  filters: ProgramFilters;
  categoryCounts: Record<ProgramCategory, number>;
  onChange: (next: Partial<ProgramFilters>) => void;
  onToggleCategory: (category: ProgramCategory) => void;
  onClear: () => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "commission-high", label: "Highest commission" },
  { value: "commission-low", label: "Lowest commission" },
  { value: "name", label: "Company name (A–Z)" },
  { value: "cookie-long", label: "Longest cookie window" },
];

const COMMISSION_FLOORS = [null, 5, 10, 20, 30, 50] as const;

export function FilterSidebar({
  filters,
  categoryCounts,
  onChange,
  onToggleCategory,
  onClear,
}: FilterSidebarProps) {
  const hasActiveFilters =
    filters.search.length > 0 ||
    filters.categories.size > 0 ||
    filters.recurringOnly ||
    filters.minCommission != null ||
    filters.sort !== "commission-high";

  return (
    <aside className="space-y-6 rounded-xl border border-ink-200 bg-white p-5 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-ink-700">
          Filters
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-medium text-brand hover:text-brand-dark"
          >
            Clear all
          </button>
        )}
      </div>

      <div>
        <label
          htmlFor="search"
          className="mb-1.5 block text-xs font-medium text-ink-600"
        >
          Search
        </label>
        <input
          id="search"
          type="search"
          placeholder="Company, product, tag…"
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
          className="w-full rounded-lg border border-ink-200 px-3 py-2 text-sm outline-none ring-brand focus:border-brand focus:ring-1"
        />
      </div>

      <div>
        <label
          htmlFor="sort"
          className="mb-1.5 block text-xs font-medium text-ink-600"
        >
          Sort by
        </label>
        <select
          id="sort"
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value as SortOption })}
          className="w-full rounded-lg border border-ink-200 px-3 py-2 text-sm outline-none ring-brand focus:border-brand focus:ring-1"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <MinCommissionFilter filters={filters} onChange={onChange} />

      <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
        <input
          type="checkbox"
          checked={filters.recurringOnly}
          onChange={(e) => onChange({ recurringOnly: e.target.checked })}
          className="h-4 w-4 rounded border-ink-300 text-brand focus:ring-brand"
        />
        Recurring commissions only
      </label>

      <fieldset>
        <legend className="mb-2 text-xs font-medium text-ink-600">
          Category
        </legend>
        <ul className="max-h-64 space-y-1 overflow-y-auto pr-1">
          {PROGRAM_CATEGORIES.map((cat) => {
            const count = categoryCounts[cat] ?? 0;
            if (count === 0) return null;
            const checked = filters.categories.has(cat);
            return (
              <li key={cat}>
                <label className="flex cursor-pointer items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-ink-50">
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleCategory(cat)}
                      className="h-4 w-4 rounded border-ink-300 text-brand focus:ring-brand"
                    />
                    <span className="text-ink-800">{cat}</span>
                  </span>
                  <span className="text-xs tabular-nums text-ink-400">
                    {count}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>
    </aside>
  );
}

function MinCommissionFilter({
  filters,
  onChange,
}: Pick<FilterSidebarProps, "filters" | "onChange">) {
  return (
    <div>
      <span className="mb-1.5 block text-xs font-medium text-ink-600">
        Min. commission (%, or $ floor)
      </span>
      <div className="flex flex-wrap gap-1.5">
        {COMMISSION_FLOORS.map((floor) => {
          const active = filters.minCommission === floor;
          const label = floor == null ? "Any" : `${floor}+`;
          return (
            <button
              key={String(floor)}
              type="button"
              onClick={() => onChange({ minCommission: floor })}
              className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                active
                  ? "bg-brand text-white"
                  : "bg-ink-100 text-ink-700 hover:bg-ink-200"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}