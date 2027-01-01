import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { pageMetadata, site } from "@/lib/seo/pages";

const PATH = "/terms";
export const metadata = pageMetadata(PATH);

export default function Page() {
  return (
    <LegalPage title="Terms of Use" updated="December 26, 2026">
      <p>
        These terms cover your use of wavenexusdigitalinvest.com, operated by {site.name} in Norfolk, Virginia. By using
        the site you agree to them. Paid work (websites, SEO, custom apps and Nexus Field) is governed by the written
        proposal or agreement you sign with us; where that agreement and these terms differ, the agreement controls.
      </p>

      <h2>Information on this site</h2>
      <p>
        We work to keep this site accurate, but it is general information, not a binding offer. Prices, features and
        availability can change, and the terms in your written proposal or agreement are the ones that apply to you.
        Articles and comparisons reflect our opinion and publicly reported information at the time of writing.
        Results from web design and SEO depend on many things outside our control, so we do not promise specific
        rankings, traffic or revenue.
      </p>

      <h2>Free audits and demos</h2>
      <p>
        Free audits, scoping calls and demos are offered without obligation. Requesting one does not create a client
        relationship or commit either of us to further work.
      </p>

      <h2>Contacting you</h2>
      <p>
        When you submit a form you agree that we may reply by phone, text message or email about your request. Message
        and data rates may apply. You can opt out at any time by replying STOP to a text or telling us. See
        our <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2>Our content</h2>
      <p>
        The text, design, logos and software on this site belong to {site.name} or its licensors. Client names and
        project work shown in the portfolio belong to their owners and are shown to illustrate our work. Please do not
        copy or reuse site content without permission.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Do not misuse the site: no attempts to break in, overload it, scrape it in a way that harms it, or submit false
        or unlawful information through its forms.
      </p>

      <h2>Links to other sites</h2>
      <p>We link to client sites and other third parties. We are not responsible for their content or practices.</p>

      <h2>Disclaimers and limits</h2>
      <p>
        The site is provided &quot;as is&quot;, without warranties of any kind to the extent the law allows. To the
        extent the law allows, {site.name} is not liable for indirect or consequential losses arising from your use of
        this website. Nothing here limits rights you have under a signed agreement with us or rights that cannot be
        waived by law.
      </p>

      <h2>Payments, cancellation and refunds</h2>
      <p>See our <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Commonwealth of Virginia.</p>

      <h2>Changes and contact</h2>
      <p>
        We may update these terms; the date above shows the latest version. Questions:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> or {site.phone}.
      </p>
    </LegalPage>
  );
}
