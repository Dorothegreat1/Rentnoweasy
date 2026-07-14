import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const sections = [
  {
    title: "1. Acceptance of these terms",
    content:
      "By accessing or using RentNowEasy, you agree to these Terms and Conditions. If you do not agree, you should not use the platform.",
  },
  {
    title: "2. What RentNowEasy provides",
    content:
      "RentNowEasy is a property marketplace that helps tenants discover rental listings and connect with landlords. RentNowEasy does not own the listed properties and is not automatically a party to any rental agreement between users.",
  },
  {
    title: "3. User accounts",
    content:
      "Users are responsible for providing accurate information, maintaining the security of their accounts, and keeping login details confidential. You must not impersonate another person or create an account using false information.",
  },
  {
    title: "4. Tenant responsibilities",
    content:
      "Tenants are responsible for reviewing listing information, arranging inspections, verifying landlords or authorized representatives, confirming payment details, and making their own rental decisions.",
  },
  {
    title: "5. Landlord responsibilities",
    content:
      "Landlords must provide accurate property information, lawful rental terms, current availability, correct contact details, and images that fairly represent the property. Misleading or fraudulent listings may be removed.",
  },
  {
    title: "6. Property inspections and payments",
    content:
      "Users should inspect properties physically before paying rent, agency fees, caution fees, service charges, or deposits. RentNowEasy is not responsible for payments made outside the platform without proper verification.",
  },
  {
    title: "7. Agency fee guidance",
    content:
      "RentNowEasy promotes an agency fee standard of 10% of annual rent. Users should carefully review all fees shown on a listing and confirm them before payment.",
  },
  {
    title: "8. Subscriptions and contact unlocks",
    content:
      "Certain tenant features may require payment, including unlocking landlord contact details. Subscription benefits, pricing, and the number of contact unlocks may change over time. Completed contact unlocks may not be refundable.",
  },
  {
    title: "9. Prohibited use",
    content:
      "You must not use RentNowEasy for fraud, unlawful listings, harassment, identity theft, unauthorized data collection, misleading advertising, malicious software, or activities that harm users or the platform.",
  },
  {
    title: "10. Listing moderation",
    content:
      "RentNowEasy may review, edit, suspend, or remove listings and accounts that violate these terms, appear fraudulent, contain inaccurate information, or create safety concerns.",
  },
  {
    title: "11. Third-party services",
    content:
      "RentNowEasy may rely on third-party services for payments, authentication, hosting, email, storage, and analytics. Those services may have their own terms and privacy practices.",
  },
  {
    title: "12. Limitation of liability",
    content:
      "To the extent permitted by law, RentNowEasy is not liable for disputes between tenants and landlords, property conditions, failed inspections, inaccurate user information, payment losses, or agreements completed outside the platform.",
  },
  {
    title: "13. Changes to the platform",
    content:
      "RentNowEasy may add, remove, suspend, or change features, prices, subscription plans, and policies as the platform develops.",
  },
  {
    title: "14. Changes to these terms",
    content:
      "These terms may be updated periodically. Continued use of the platform after an update means you accept the revised terms.",
  },
  {
    title: "15. Contact",
    content:
      "Questions about these terms can be sent to hello@rentnoweasy.com.",
  },
];

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pt-20 text-white">
        <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-16 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Legal
            </p>

            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
              Terms & Conditions
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400">
              These terms explain the rules for using RentNowEasy as a tenant,
              landlord, visitor, or account holder.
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
                Important notice
              </p>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                These terms are a general platform draft and should be reviewed
                by a qualified Nigerian lawyer before launch.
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