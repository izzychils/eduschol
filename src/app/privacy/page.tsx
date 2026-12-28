import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { PageLanding, SectionBlock, Bullets } from "@/components/marketing/page-shell";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  path: "/privacy",
  description: `How ${site.name} handles student, staff and parent information. The workspace keeps records in your own browser.`,
});

export default function PrivacyPage() {
  return (
    <PageLanding
      eyebrow="Privacy Policy"
      title="Student records deserve"
      accent="careful handling."
      intro={`The ${site.name} workspace keeps records in your own browser, and no analytics service is connected. This page explains exactly what that means for the school records you see in it.`}
      meta={`Last updated ${site.lastUpdated}`}
    >
      <SectionBlock title="Who we are">
        <p>
          {site.name} is based in {site.location}. For any privacy question, or
          to ask that something be removed, write to{" "}
          <a
            className="font-semibold text-brand underline decoration-brand/30 underline-offset-2 hover:decoration-brand"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>
          .
        </p>
      </SectionBlock>

      <SectionBlock title="What the workspace stores">
        <p>
          Accounts, student records, attendance, scores, invoices and announcements are kept in
          your browser's local storage on the device you used, starting from a sample
          school. Nothing is sent to an {site.name} server.
        </p>
        <p>
          There is no account database to look up, no email is delivered by the workspace and no payment
          is processed.
        </p>
      </SectionBlock>

      <SectionBlock title="What we do not collect">
        <Bullets
          items={[
            "No analytics, advertising identifiers or tracking pixels.",
            "No payment or card details. Invoices in the workspace are records only.",
            "Passwords are never sent to us. The workspace keeps a salted hash in your own browser.",
            "No uploaded documents are transmitted or stored.",
            "No student data leaves the browser you used.",
          ]}
        />
      </SectionBlock>

      <SectionBlock title="When you contact us">
        <p>
          The demo request form does not store anything on this site. It opens an email in your own
          email app with your answers filled in, and we receive them only if you send it.
        </p>
      </SectionBlock>

      <SectionBlock title="When schools store data with us">
        <p>
          School records hold the personal data of minors, which requires a higher standard than most
          software. Before {site.name} stores any school's records on a server, this page will state
          what is stored on the server, the lawful basis for processing it, how long it is
          retained, who can access it and how a guardian can request correction or deletion.
        </p>
        <p>
          The school remains the data controller for its students and staff; {site.company}
          provides the tooling and processes that data only on the school's instructions.
        </p>
      </SectionBlock>

      <SectionBlock title="Access and your choices">
        <p>
          Each role in the workspace sees only what that role should see: teachers see their classes,
          parents see only their own children, and finance stays with the bursar and head. Clearing
          site data for this address removes everything the workspace stored.
        </p>
      </SectionBlock>
    </PageLanding>
  );
}
