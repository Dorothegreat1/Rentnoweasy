import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const sections = [
  {
    title: "1. Introduction",
    content:
      "This Privacy Policy explains how RentNowEasy collects, uses, stores, shares, and protects personal information when you visit the website, create an account, list a property, search for a home, make a payment, unlock a landlord contact, or use other platform features.",
  },
  {
    title: "2. Information we may collect",
    content:
      "We may collect information such as your name, email address, phone number, account role, profile details, property information, listing images, payment references, subscription details, contact-unlock records, messages, support enquiries, device information, browser information, IP address, and platform activity.",
  },
  {
    title: "3. Information provided by landlords",
    content:
      "Landlords may provide property titles, descriptions, locations, prices, fees, images, availability status, contact details, and other listing information. Landlords are responsible for ensuring that the information they submit is accurate and lawful.",
  },
  {
    title: "4. How we use personal information",
    content:
      "We may use personal information to create and manage accounts, publish and display property listings, enable property searches, process subscriptions, verify payments, manage contact unlocks, support communication between users, provide customer support, prevent fraud, improve platform performance, maintain security, and comply with legal obligations.",
  },
  {
    title: "5. Lawful basis for processing",
    content:
      "Depending on the activity, RentNowEasy may process personal information based on your consent, the performance of a contract, compliance with a legal obligation, protection of legitimate interests, or another lawful basis permitted by applicable data-protection law.",
  },
  {
    title: "6. Property listings and public information",
    content:
      "Certain information submitted by landlords is intended to be public, including property titles, descriptions, locations, prices, images, property features, and availability. A landlord’s phone number is not intended to be displayed publicly and may only be revealed through the contact-unlock process.",
  },
  {
    title: "7. Payments",
    content:
      "Payments may be processed through third-party payment providers such as Paystack. RentNowEasy may receive transaction references, payment status, email addresses, and related information required to verify payment. RentNowEasy does not need to store full payment-card details.",
  },
  {
    title: "8. Supabase and platform infrastructure",
    content:
      "RentNowEasy may use third-party infrastructure providers for authentication, databases, file storage, email delivery, hosting, analytics, and security. These providers may process personal information on behalf of RentNowEasy in accordance with their own terms and privacy practices.",
  },
  {
    title: "9. Cookies and similar technologies",
    content:
      "RentNowEasy may use cookies, local storage, session storage, and similar technologies to keep users signed in, remember preferences, protect accounts, measure platform usage, and improve the user experience.",
  },
  {
    title: "10. How information may be shared",
    content:
      "Information may be shared with service providers that support payments, hosting, authentication, storage, email, analytics, security, or customer support. Information may also be disclosed when required by law, to protect users, investigate fraud, enforce platform rules, or complete a business reorganization.",
  },
  {
    title: "11. International data transfers",
    content:
      "Some service providers may store or process information outside Nigeria. Where this occurs, RentNowEasy should take reasonable steps to ensure that appropriate legal and security safeguards are used.",
  },
  {
    title: "12. Data retention",
    content:
      "Personal information may be retained for as long as necessary to provide platform services, maintain transaction and subscription records, resolve disputes, prevent fraud, enforce agreements, meet legal obligations, and protect legitimate business interests.",
  },
  {
    title: "13. Data security",
    content:
      "RentNowEasy uses reasonable technical and organizational measures to protect personal information. However, no internet service, database, or storage system can be guaranteed to be completely secure.",
  },
  {
    title: "14. Your privacy rights",
    content:
      "Subject to applicable law, you may have the right to request access to your personal information, ask for inaccurate information to be corrected, request deletion, withdraw consent, object to certain processing, request restriction, or request a portable copy of your information.",
  },
  {
    title: "15. Account deletion",
    content:
      "Users may request the closure of their account and deletion of eligible personal information. Some records may need to be retained where required for payment verification, fraud prevention, dispute resolution, legal compliance, or legitimate business purposes.",
  },
  {
    title: "16. Children’s privacy",
    content:
      "RentNowEasy is not intended for children who are not legally able to enter rental or payment agreements. Users should not submit personal information relating to children unless they have a lawful reason and proper authority to do so.",
  },
  {
    title: "17. Third-party links",
    content:
      "The platform may contain links to third-party websites or services. RentNowEasy is not responsible for the privacy practices, security, or content of those third parties.",
  },
  {
    title: "18. Changes to this policy",
    content:
      "This Privacy Policy may be updated as RentNowEasy introduces new features, changes service providers, or responds to legal and regulatory requirements. The updated date will be displayed on this page.",
  },
  {
    title: "19. Contact and privacy requests",
    content:
      "Questions, privacy requests, correction requests, or account-deletion requests may be sent to hello@rentnoweasy.com.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pt-20 text-white">
        <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-16 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Privacy
            </p>

            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
              Privacy Policy
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400">
              This policy explains how RentNowEasy handles personal information
              belonging to visitors, tenants, landlords, and account holders.
            </p>

            <div className="mt-8 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-gray-400">
              Last updated: July 12, 2026
            </div>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[260px_1fr]">
            <aside className="h-fit rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-5 lg:sticky lg:top-28">
              <p className="text-sm font-semibold text-white">
                Privacy notice
              </p>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                This is a working policy draft. It should be reviewed against
                RentNowEasy’s final database fields, vendors, cookies, payment
                flow, retention rules, and legal obligations before launch.
              </p>

              <a
                href="mailto:hello@rentnoweasy.com"
                className="mt-5 inline-flex text-sm font-semibold text-blue-400 hover:text-blue-300"
              >
                hello@rentnoweasy.com
              </a>
            </aside>

            <div className="space-y-5">
              {sections.map((section) => (
                <article
                  key={section.title}
                  className="rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6 sm:p-8"
                >
                  <h2 className="text-xl font-bold text-white">
                    {section.title}
                  </h2>

                  <p className="mt-4 text-sm leading-8 text-gray-400 sm:text-base">
                    {section.content}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}