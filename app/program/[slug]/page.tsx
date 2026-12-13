import Link from "next/link";
import { notFound } from "next/navigation";
import {
  affiliatePrograms,
  getProgramBySlug,
} from "@/data/affiliatePrograms";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return affiliatePrograms.map((p) => ({ slug: p.slug }));
}

export default async function ProgramPage({ params }: PageProps) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        href="/"
        className="mb-6 inline-flex text-sm font-medium text-brand hover:text-brand-dark"
      >
        ← Back to directory
      </Link>

      <div className="rounded-2xl border border-ink-200 bg-white p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-brand-dark">
              {program.category}
            </p>
            <h1 className="mt-1 text-3xl font-semibold text-ink-950">
              {program.companyName}
            </h1>
            <p className="text-lg text-ink-500">{program.productName}</p>
          </div>
          {program.recurring && (
            <span className="rounded-lg bg-teal-50 px-3 py-1 text-sm font-medium text-teal-800">
              Recurring payouts
            </span>
          )}
        </div>

        <p className="text-ink-700 leading-relaxed">{program.description}</p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <Detail label="Commission" value={program.commissionDisplay} />
          <Detail
            label="Commission type"
            value={formatCommissionType(program.commissionType)}
          />
          {program.cookieDays != null && (
            <Detail label="Cookie duration" value={`${program.cookieDays} days`} />
          )}
          {program.payoutThreshold && (
            <Detail label="Payout threshold" value={program.payoutThreshold} />
          )}
          {program.network && (
            <Detail label="Network" value={program.network} />
          )}
          <Detail
            label="Payment methods"
            value={program.paymentMethods.join(", ")}
          />
        </dl>

        {program.tags.length > 0 && <TagsList tags={program.tags} />}

        <ProgramCta program={program} />
      </div>

      <p className="mt-6 text-xs text-ink-500">
        Rates and terms are illustrative. Last curated as sample data—always read
        the current agreement on the official affiliate page.
      </p>
    </article>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-ink-50 px-4 py-3">
      <dt className="text-xs font-medium uppercase tracking-wide text-ink-500">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium text-ink-900">{value}</dd>
    </div>
  );
}

function formatCommissionType(
  type: string,
): string {
  switch (type) {
    case "percentage":
      return "Percentage of sale or subscription";
    case "flat":
      return "Flat bounty (CPA)";
    case "hybrid":
      return "Hybrid (bounty + recurring)";
    case "variable":
      return "Variable by category or tier";
    default:
      return type;
  }
}

function TagsList({ tags }: { tags: string[] }) {
  return (
    <div className="mt-8">
      <h2 className="text-sm font-semibold text-ink-800">Tags</h2>
      <ul className="mt-2 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-ink-100 px-3 py-1 text-xs font-medium text-ink-700"
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProgramCta({
  program,
}: {
  program: (typeof affiliatePrograms)[number];
}) {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <a
        href={program.affiliateUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex flex-1 items-center justify-center rounded-lg bg-brand px-4 py-3 text-center text-sm font-semibold text-white hover:bg-brand-dark"
      >
        Open affiliate signup
      </a>
      {program.websiteUrl && (
        <a
          href={program.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center rounded-lg border border-ink-200 px-4 py-3 text-center text-sm font-medium text-ink-800 hover:bg-ink-50"
        >
          Company website
        </a>
      )}
    </div>
  );
}