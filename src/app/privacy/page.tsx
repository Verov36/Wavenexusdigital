import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import { pageMetadata, site } from "@/lib/seo/pages";

const PATH = "/privacy";
export const metadata = pageMetadata(PATH);

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" updated="January 1, 2027">
      <p>
        This policy explains what {site.name} (&quot;WaveNexus&quot;, &quot;we&quot;, &quot;us&quot;) collects through
        wavenexusdigitalinvest.com, why we collect it, and the choices you have. We are based in Norfolk, Virginia.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>What you send us.</strong> When you fill out the audit, demo or contact form we receive what you type:
          your name, business name, email, phone number, website, type of business, number of technicians, city and your
          message. We only ask
          for what we need to answer you.
        </li>
        <li>
          <strong>Usage data, with your permission.</strong> If you accept tracking, the tools listed
          under <a href="#cookies">Cookies and tracking</a> record the pages you view, some buttons you click, your
          device and browser type, your IP address or approximate location, and how you reached the site. They also
          record that a form was sent and, for Google Analytics, the type of business or service you picked. We do not
          send them your name, contact details or message.
        </li>
        <li>
          <strong>Technical logs.</strong> Our hosting provider records IP addresses and request details for security
          and to keep the site running.
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To reply to your request and to deliver the audit, demo or service you asked for.</li>
        <li>To contact you by phone, text message or email about that request.</li>
        <li>To understand which pages are useful and improve the site.</li>
        <li>To see whether our ads lead to inquiries, if you accept tracking.</li>
        <li>To protect the site from abuse and meet legal obligations.</li>
      </ul>
      <p>
        We do not sell your personal information for money. If you accept tracking, we share usage data with OpenAI to
        measure our ads, as described below. Some state laws may treat that as sharing for advertising; choosing
        &quot;Decline&quot; prevents it.
      </p>

      <h2 id="cookies">Cookies and tracking</h2>
      <p>
        The site works without cookies or tracking. We use three tracking tools, and none of them loads until you
        choose &quot;Accept&quot; on the cookie notice:
      </p>
      <ul>
        <li><strong>Google Analytics</strong> shows us how the site is used.</li>
        <li><strong>Metricool</strong> counts visits. It receives the address of the page you are on.</li>
        <li>
          <strong>OpenAI</strong> tells us whether our ads in ChatGPT lead to visits, inquiries and demo requests. It
          receives the pages you view and the fact that a form was sent.
        </li>
      </ul>
      <p>
        These companies may set cookies or similar identifiers and handle the data under their own privacy policies. If
        your browser sends a Global Privacy Control signal, tracking stays off. Your choice is stored in your browser,
        not in a cookie. You can change it at any
        time: <CookieSettingsButton className="text-amber-400 underline underline-offset-2 hover:text-amber-300" />. If
        you switch to &quot;Decline&quot;, we stop the tools and delete the cookies they set on this site. Data they
        already received is kept under their own policies.
      </p>

      <h2>Who processes data for us</h2>
      <ul>
        <li><strong>Vercel</strong> hosts the website.</li>
        <li><strong>Railway</strong> hosts the customer database our forms send submissions to.</li>
        <li><strong>Google, Metricool and OpenAI</strong> provide the tracking tools above, only if you accept them.</li>
        <li><strong>Unsplash</strong> serves some photographs on the site, so your browser requests those images from its servers.</li>
      </ul>
      <p>
        Links to other websites, including client sites in our portfolio, Instagram and YouTube, are covered by those
        sites&apos; own policies.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep form submissions for as long as we are in contact with you or working together, and afterwards only as
        long as needed for business records. Ask us to delete your information and we will, unless the law requires us
        to keep it.
      </p>

      <h2>Your choices and rights</h2>
      <p>
        You can ask to see, correct or delete the personal information we hold about you, or tell us to stop contacting
        you, by emailing <a href={`mailto:${site.email}`}>{site.email}</a> or calling {site.phone}. Reply STOP to any
        text message to stop texts. Depending on where you live, state privacy laws may give you additional rights; we
        will honor a verified request from any visitor and will not treat you differently for making one. If we decline
        a request, you can reply to ask us to reconsider.
      </p>

      <h2>Security</h2>
      <p>
        The site is served over HTTPS and submissions are stored with access limited to WaveNexus. No method of
        transmission or storage is perfectly secure, so please do not send passwords or payment details through our
        forms.
      </p>

      <h2>Children</h2>
      <p>This site is for businesses. It is not directed to children under 13, and we do not knowingly collect their information.</p>

      <h2>Changes</h2>
      <p>If this policy changes, we will post the new version here and update the date at the top.</p>

      <h2>Contact</h2>
      <p>
        {site.name}, Norfolk, Virginia · <a href={`mailto:${site.email}`}>{site.email}</a> · {site.phone}. See also
        our <Link href="/terms">Terms</Link>.
      </p>
    </LegalPage>
  );
}
