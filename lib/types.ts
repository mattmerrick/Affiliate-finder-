export type CommissionType = "percentage" | "flat" | "hybrid" | "variable";

export type ProgramCategory =
  | "SaaS & Software"
  | "E-commerce & Retail"
  | "Web Hosting & Domains"
  | "Finance & Fintech"
  | "Education & Courses"
  | "Health & Wellness"
  | "Travel"
  | "Gaming"
  | "Marketing & SEO"
  | "VPN & Security"
  | "Email & Productivity";

export const PROGRAM_CATEGORIES: ProgramCategory[] = [
  "SaaS & Software",
  "E-commerce & Retail",
  "Web Hosting & Domains",
  "Finance & Fintech",
  "Education & Courses",
  "Health & Wellness",
  "Travel",
  "Gaming",
  "Marketing & SEO",
  "VPN & Security",
  "Email & Productivity",
];

export interface AffiliateProgram {
  id: string;
  slug: string;
  companyName: string;
  productName: string;
  category: ProgramCategory;
  tags: string[];
  description: string;
  commissionType: CommissionType;
  /** For sorting/filtering; percentage or flat USD equivalent where noted */
  commissionMin?: number;
  commissionMax?: number;
  commissionDisplay: string;
  recurring: boolean;
  cookieDays?: number;
  payoutThreshold?: string;
  paymentMethods: string[];
  affiliateUrl: string;
  websiteUrl?: string;
  network?: string;
}

export type SortOption =
  | "commission-high"
  | "commission-low"
  | "name"
  | "cookie-long";

export interface ProgramFilters {
  search: string;
  categories: Set<ProgramCategory>;
  recurringOnly: boolean;
  minCommission: number | null;
  sort: SortOption;
}