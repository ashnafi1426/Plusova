import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Plusova Media Solution collects, uses, stores, and deletes your contact information and cookie preferences.",
  path: "/privacy",
});

export default async function PrivacyPage() {
  const settings = await getSiteSettings();

  return (
    <Section variant="white">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <div className="max-w-3xl space-y-6 sm:space-y-8">
        <div>
          <h1 className="text-h1 text-ink-900">Privacy Policy</h1>
          <p className="mt-3 text-body text-ink-700">
            At {settings.companyName}, we respect your privacy and only collect the details we
            need to reply to your enquiries and improve our website.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-h3 text-ink-900">1. What information we collect</h2>
          <p className="text-body text-ink-700">
            When you submit our contact form, we collect your name, phone number, optional email
            address, selected service, budget range, and message. To prevent spam and abuse, we
            also record a daily-salted cryptographic hash of your IP address—we never store your
            raw IP address.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-h3 text-ink-900">2. Why we collect it</h2>
          <p className="text-body text-ink-700">
            We use your contact details solely to respond to your enquiry, prepare a project
            proposal, and follow up on our conversation. We never sell or rent your data to
            third parties.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-h3 text-ink-900">3. How long we keep your data</h2>
          <p className="text-body text-ink-700">
            Enquiry records are retained for up to 24 months so our team can reference past
            proposals and conversations, after which they are deleted or anonymized.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-h3 text-ink-900">4. Cookies and analytics</h2>
          <p className="text-body text-ink-700">
            We store your cookie preference in a small consent cookie for 180 days. Google
            Analytics is only loaded if you click &ldquo;Accept&rdquo; on the cookie banner. If
            you decline, no analytics cookies are set.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-h3 text-ink-900">5. How to request deletion</h2>
          <p className="text-body text-ink-700">
            You may ask to view, update, or delete your enquiry details at any time by emailing{" "}
            <a
              href={`mailto:${settings.email}`}
              className="font-semibold text-ink-900 underline underline-offset-4 hover:text-gold-700"
            >
              {settings.email}
            </a>{" "}
            or calling {settings.phonePrimary}.
          </p>
        </div>
      </div>
    </Section>
  );
}
