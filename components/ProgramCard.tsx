import Link from "next/link";
import type { AffiliateProgram } from "@/lib/types";

interface ProgramCardProps {
  program: AffiliateProgram;
}

export function ProgramCard({ program }: ProgramCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-ink-200 bg-white p-5 transition-colors hover:border-brand/40">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-ink-950">
            <Link
              href={`/program/${program.slug}`}
              className="hover:text-brand-dark"
            >
              {program.companyName}
            </Link>
          </h2>
          <p className="text-sm text-ink-500">{program.productName}</p>
        </div>
        <span className="rounded-md bg-ink-100 px-2 py-0.5 text-xs font-medium text-ink-700">
          {program.category}
        </span>
      </div>

      <p className="mb-4 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-600">
        {program.description}
      </p>

      <dl className="space-y-2 border-t border-ink-100 pt-4 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-ink-500">Commission</dt>
          <dd className="text-right font-medium text-ink-900">
            {program.commissionDisplay}
          </dd>
        </div>
        <div className="flex flex-wrap justify-between gap-2">
          <div className="flex gap-3 text-ink-500">
            {program.recurring && (
              <span className="rounded bg-teal-50 px-1.5 py-0.5 text-xs font-medium text-teal-800">
                Recurring
              </span>
            )}
            {program.cookieDays != null && (
              <span>{program.cookieDays}d cookie</span>
            )}
          </div>
          {program.network && (
            <span className="text-xs text-ink-400">{program.network}</span>
          )}
        </div>
      </dl>

      <CardActions program={program} />
    </article>
  );
}

function CardActions({ program }: ProgramCardProps) {
  return (
    <div className="mt-4 flex gap-2">
      <Link
        href={`/program/${program.slug}`}
        className="flex-1 rounded-lg border border-ink-200 px-3 py-2 text-center text-sm font-medium text-ink-800 hover:bg-ink-50"
      >
        Details
      </Link>
      <a
        href={program.affiliateUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 rounded-lg bg-brand px-3 py-2 text-center text-sm font-medium text-white hover:bg-brand-dark"
      >
        Apply
      </a>
    </div>
  );
}