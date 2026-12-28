import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { liveProducts, plannedFeatures } from "@/lib/products";
import { site } from "@/lib/site";
import { PageLanding, SectionBlock, Bullets } from "@/components/marketing/page-shell";

export const metadata = pageMetadata({
  title: "Products",
  path: "/products",
  description:
    "The Eduschol modules: admissions, attendance, results and CBT, fees, staff records and the parent portal.",
});

export default function ProductsPage() {
  return (
    <PageLanding
      eyebrow="Products"
      title="Six modules,"
      accent="one record of truth."
      intro="Every Eduschol module reads and writes the same student record. You can adopt them together or start with admissions and grow into results and fees."
      meta="Open by demo request. Sample school included."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {liveProducts.map((module) => (
          <div key={module.name} className="rounded-[18px] border border-line bg-canvas p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-[15px] font-bold tracking-[-0.02em] text-ink">{module.name}</h2>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-muted/70">
                {module.audience}
              </span>
            </div>
            <p className="mt-2 text-[12px] leading-relaxed text-muted">{module.copy}</p>
          </div>
        ))}
      </div>

      <SectionBlock title="Planned, not yet available">
        <Bullets items={plannedFeatures} />
      </SectionBlock>

      <SectionBlock title="Who Eduschol serves">
        <p>
          Administrators, head teachers, bursars, form teachers and parents at schools that would
          rather keep one accurate record than reconcile several. If your terms currently end with
          three departments comparing spreadsheets, this is the problem Eduschol removes.
        </p>
      </SectionBlock>

      <SectionBlock title="The intelligence layer">
        <p>
          The academic assistants read from the records already in the workspace. Ask for a class
          summary, a draft report comment or a parent letter and the answer is built from real
          scores and real attendance - then shown to a human for approval before anything is sent.
        </p>
      </SectionBlock>

      <p>
        Ready to see it?{" "}
        <Link
          href="/request-demo"
          className="font-semibold text-brand underline decoration-brand/30 underline-offset-2 hover:decoration-brand"
        >
          Request a demo of the sample school
        </Link>{" "}
        or{" "}
        <Link
          href="/contact"
          className="font-semibold text-brand underline decoration-brand/30 underline-offset-2 hover:decoration-brand"
        >
          talk to {site.company}
        </Link>
        .
      </p>
    </PageLanding>
  );
}
