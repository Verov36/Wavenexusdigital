import LegalPage from "@/components/LegalPage";
import { pageMetadata, site } from "@/lib/seo/pages";

const PATH = "/accessibility";
export const metadata = pageMetadata(PATH);

export default function Page() {
  return (
    <LegalPage title="Accessibility" updated="January 1, 2027">
      <p>
        {site.name} wants everyone to be able to use this website, including people who use screen readers, keyboard
        navigation, voice control or screen magnification. We aim to follow the Web Content Accessibility Guidelines
        (WCAG) 2.1 at Level AA.
      </p>

      <h2>What we do</h2>
      <ul>
        <li>Text alternatives for meaningful images.</li>
        <li>Forms with visible labels that can be completed with a keyboard alone.</li>
        <li>Buttons and links that say what they do.</li>
        <li>Less movement on the page if your device is set to reduce motion.</li>
      </ul>

      <h2>Known limits</h2>
      <p>
        We review the site as we update it, and some pages do not yet fully meet the standard. For example, some small gray text
        has less contrast than it should. Sites we link to,
        including client sites, are outside our control.
      </p>

      <h2>Tell us about a problem</h2>
      <p>
        If something on this site is hard to use, or you need information in another format, email{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone}. Tell us the page and what went wrong,
        and we will get you what you need and work on a fix.
      </p>
    </LegalPage>
  );
}
