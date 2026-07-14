import Link from "next/link";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const planFeatures = [
  "Unlock up to 5 landlord contacts",
  "Access previously unlocked contacts",
  "Browse all public property listings",
  "View complete property pricing details",
  "Use tenant dashboard and unlock history",
];

const faqs = [
  {
    question: "How many landlord contacts can I unlock?",
    answer:
      "The current RentNowEasy tenant plan includes up to five landlord contact unlocks after successful payment.",
  },
  {
    question: "Will I be charged again for the same property?",
    answer:
      "No. Once you unlock a landlord contact for a property, reopening that property should not deduct another unlock.",
  },
  {
    question: "What happens when my unlocks finish?",
    answer:
      "You will be asked to purchase another subscription before unlocking a new landlord contact.",
  },
  {
    question: "Can landlords list properties for free?",
    answer:
      "Yes. Under the current RentNowEasy model, landlords can list properties for free.",
  },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pt-20 text-white">
        <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-16 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Simple pricing
            </p>

            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
              Pay once. Unlock landlord contacts.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              Tenants only pay when they are ready to contact landlords.
              Landlords can list properties for free.
            </p>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <div className="rounded-[2rem] border border-blue-500/30 bg-gradient-to-br from-blue-600/20 via-[#0a1022] to-purple-600/15 p-7 shadow-[0_40px_120px_rgba(0,0,0,0.35)] sm:p-10">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                    Tenant plan
                  </span>

                  <h2 className="mt-5 text-3xl font-bold">
                    Contact Unlock Pack
                  </h2>

                  <p className="mt-4 max-w-xl leading-7 text-gray-400">
                    Get access to landlord phone numbers for properties you are
                    seriously interested in.
                  </p>
                </div>

                <div className="sm:text-right">
                  <p className="text-sm text-gray-500">Current price</p>

                  <p className="mt-1 text-4xl font-bold text-white">
                    ₦3,000
                  </p>

                  <p className="mt-1 text-sm text-gray-400">
                    One-time payment
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {planFeatures.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-[#04130f]">
                      ✓
                    </span>

                    <p className="text-sm leading-6 text-gray-300">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/subscribe"
                className="mt-8 flex w-full items-center justify-center rounded-2xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Subscribe and Get 5 Unlocks
              </Link>

              <p className="mt-4 text-center text-xs leading-6 text-gray-500">
                Payment is processed securely through Paystack.
              </p>
            </div>

            <div className="space-y-6">
              <article className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-400">
                  For landlords
                </p>

                <h2 className="mt-4 text-3xl font-bold">
                  List properties for free
                </h2>

                <p className="mt-4 leading-8 text-gray-400">
                  Landlords can publish available properties, add photos, update
                  listing status, and receive tenant enquiries without paying a
                  listing fee.
                </p>

                <Link
                  href="/add-listing"
                  className="mt-7 inline-flex rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
                >
                  List Your Property
                </Link>
              </article>

              <article className="rounded-[2rem] border border-blue-500/20 bg-blue-500/10 p-7">
                <p className="text-sm font-semibold text-blue-200">
                  Fair rental-cost policy
                </p>

                <p className="mt-4 text-2xl font-bold">
                  Agency fee is 10% of annual rent.
                </p>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  RentNowEasy promotes transparent pricing so tenants can see
                  what they should pay before contacting a landlord.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-[#070b1a] px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                Pricing questions
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                What you should know before paying
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7"
                >
                  <h3 className="text-xl font-bold">{faq.question}</h3>

                  <p className="mt-4 text-sm leading-7 text-gray-400">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gradient-to-r from-blue-600/20 via-[#0a1022] to-purple-600/20 p-8 text-center sm:p-12">
            <h2 className="text-3xl font-bold sm:text-5xl">
              Ready to contact a landlord?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-300">
              Browse available homes first, then subscribe when you find a
              property you want to inspect.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/search"
                className="rounded-2xl bg-blue-600 px-6 py-4 text-sm font-semibold transition hover:bg-blue-500"
              >
                Browse Properties
              </Link>

              <Link
                href="/subscribe"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold transition hover:bg-white/10"
              >
                View Subscription
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}