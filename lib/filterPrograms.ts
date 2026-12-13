import type { AffiliateProgram, ProgramCategory, ProgramFilters } from "./types";

function commissionSortValue(program: AffiliateProgram): number {
  if (program.commissionMax != null) return program.commissionMax;
  if (program.commissionMin != null) return program.commissionMin;
  return 0;
}

export function filterAndSortPrograms(
  programs: AffiliateProgram[],
  filters: ProgramFilters,
): AffiliateProgram[] {
  const q = filters.search.trim().toLowerCase();

  let result = programs.filter((p) => {
    if (filters.categories.size > 0 && !filters.categories.has(p.category)) {
      return false;
    }
    if (filters.recurringOnly && !p.recurring) {
      return false;
    }
    if (filters.minCommission != null) {
      const max = commissionSortValue(p);
      if (max < filters.minCommission) return false;
    }
    if (!q) return true;
    const haystack = [
      p.companyName,
      p.productName,
      p.description,
      p.category,
      ...p.tags,
      p.commissionDisplay,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  result = [...result].sort((a, b) => {
    switch (filters.sort) {
      case "commission-high":
        return commissionSortValue(b) - commissionSortValue(a);
      case "commission-low":
        return commissionSortValue(a) - commissionSortValue(b);
      case "cookie-long":
        return (b.cookieDays ?? 0) - (a.cookieDays ?? 0);
      case "name":
      default:
        return a.companyName.localeCompare(b.companyName);
    }
  });

  return result;
}

export function countByCategory(
  programs: AffiliateProgram[],
): Record<ProgramCategory, number> {
  const counts = {} as Record<ProgramCategory, number>;
  for (const p of programs) {
    counts[p.category] = (counts[p.category] ?? 0) + 1;
  }
  return counts;
}