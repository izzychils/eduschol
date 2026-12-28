import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { liveProducts, plannedFeatures } from "@/lib/products";
import { site } from "@/lib/site";
import { PageLanding, SectionBlock, Bullets } from "@/components/marketing/page-shell";

export const metadata = pageMetadata({
  title: "Company Verification",
  description:
    "Official company information for Eduschol: name, website, business email, location, products and current development stage.",
  path: "/verify",
});

const linkClass =
  "font-semibold text-brand underline decoration-brand/30 underline-offset-2 hover:decoration-brand";

const details: { label: string; value: string; href?: string }[] = [
  { label: "Company name", value: site.company },
  ...(site.registrationNumber
    ? [{ label: "Registration number", value: site.registrationNumber }]
    : []),
  { label: "Product", value: `${site.name}, a school management system` },
  { label: "Official website", value: site.url, href: site.url },
  { label: "Business email", value: site.email, href: `mailto:${site.email}` },
  { label: "Location", value: site.location },
  { label: "Development stage", value: "Website live. Workspace open by demo request." },
];

export default function VerifyPage() {
  return (
    <PageLanding
      eyebrow="Company Verification"
      title="Official Eduschol"
      accent="company information."
      intro="Use this page to confirm who Eduschol is, how to reach us, what the product does and which parts of it are available today."
      meta={`Last updated ${site.lastUpdated}`}
    >
      <SectionBlock title="Company details">
        <dl className="grid gap-3 sm:grid-cols-2">
          {details.map((item) => (
            <div key={item.label} className="rounded-[18px] border border-line bg-canvas p-4">
              <dt className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-muted/70">
                {item.label}
              </dt>
              <dd className="mt-1 break-words text-[12.5px] font-semibold text-ink">
                {item.href ? (
                  <a href={item.href} className="transition-colors hover:text-brand">
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </SectionBlock>

      <SectionBlock title="What Eduschol does">
        <p>{site.description}</p>
        <p>
          The workspace runs in a web browser, with nothing to install, and comes with a sample
          school. Public sign-up is closed for now:{" "}
          <Link href="/request-demo" className={linkClass}>
            request a demo
          </Link>{" "}
          to see it.
        </p>
      </SectionBlock>

      <SectionBlock title="Available by demo request">
        <Bullets items={liveProducts.map((product) => `${product.name}: ${product.copy}`)} />
      </SectionBlock>

      <SectionBlock title="Planned, not yet available">
        <Bullets items={plannedFeatures} />
      </SectionBlock>

      <SectionBlock title="How to confirm you are dealing with Eduschol">
        <Bullets
          items={[
            `The official website is ${site.url}. The address without www redirects to it.`,
            `The official business email is ${site.email}, on the same domain as the website.`,
            "To check a message or an offer that uses our name, write to that address and ask us to confirm it.",
          ]}
        />
      </SectionBlock>

      <p>
        <Link href="/about" className={linkClass}>
          Read about Eduschol
        </Link>
        ,{" "}
        <Link href="/products" className={linkClass}>
          see the modules
        </Link>{" "}
        or{" "}
        <Link href="/contact" className={linkClass}>
          contact us
        </Link>
        .
      </p>
    </PageLanding>
  );
}
