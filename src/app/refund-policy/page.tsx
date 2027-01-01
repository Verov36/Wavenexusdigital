import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { pageMetadata, site } from "@/lib/seo/pages";

const PATH = "/refund-policy";
export const metadata = pageMetadata(PATH);

export default function Page() {
  return (
    <LegalPage title="Refund & Cancellation Policy" updated="December 26, 2026">
      <p>
        Nothing is sold or charged through this website. Every paid engagement with {site.name} starts with a written
        proposal or agreement, and that document sets the price, payment schedule, cancellation terms and any refund
        terms for your project. This page explains how that works.
      </p>

      <h2>Free audits, demos and scoping calls</h2>
      <p>These are free. There is nothing to cancel and nothing to refund.</p>

      <h2>Websites, SEO and custom apps</h2>
      <p>
        Deposits, milestone payments, monthly fees and what happens if either of us ends the project early are stated
        in your proposal or agreement before you pay anything. If something in it is unclear, ask us before you sign.
      </p>

      <h2>Nexus Field</h2>
      <p>
        Nexus Field is billed per technician per month with no long-term contract. Any setup fee, the billing date and
        how to cancel are stated in your service agreement before you are charged. To cancel, contact us using the
        details below.
      </p>

      <h2>Asking for a refund</h2>
      <p>
        If you believe you were charged in error, or you are unhappy with work you paid for, email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone}. Tell us what happened and we will
        review it against your agreement and reply promptly.
      </p>

      <p>See also our <Link href="/terms">Terms of Use</Link>.</p>
    </LegalPage>
  );
}
