import Link from "next/link";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const tenantSteps = [
  {
    number: "01",
    title: "Search available homes",
    description:
      "Use location, property type, bedrooms, and yearly budget to discover suitable rental listings.",
  },
  {
    number: "02",
    title: "Review the full rental cost",
    description:
      "See the rent, agency fee, service charge, caution fee, and other available costs before contacting anyone.",
  },
  {
    number: "03",
    title: "Unlock the landlord’s contact",
    description:
      "Use your RentNowEasy subscription to unlock the landlord’s verified phone number.",
  },
  {
    number: "04",
    title: "Inspect the property",
    description:
      "Speak directly with the landlord and arrange a physical inspection before making payment.",
  },
  {
    number: "05",
    title: "Complete your rental",
    description:
      "Agree on the terms, confirm the property details, and move into your new home.",
  },
];

const landlordSteps = [
  {
    number: "01",
    title: "Create a landlord account",
    description:
      "Register, select the landlord role, and complete your profile information.",
  },
  {
    number: "02",
    title: "List your property",
    description:
      "Add the title, location, property details, rental price, fees, description, and photos.",
  },
  {
    number: "03",
    title: "Publish your listing",
    description:
      "Review the property information and make the listing available to tenants.",
  },
  {
    number: "04",
    title: "Receive tenant enquiries",
    description:
      "Interested tenants can discover your property and unlock your contact details.",
  },
  {
    number: "05",
    title: "Rent your property faster",
    description:
      "Arrange inspections, speak directly with serious tenants, and reduce vacancy time.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pt-20 text-white">
        <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-20 h-72 w-72 rounded-full bg-emerald-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              How RentNowEasy works
            </p>

            <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
              A simpler rental journey for tenants and landlords.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              Search, connect, inspect, and rent through one transparent
              platform built for the Nigerian housing market.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/search"
                className="rounded-2xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Search Properties
              </Link>

              <Link
                href="/add-listing"
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                List Your Property
              </Link>
            </div>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
            <JourneySection
              label="For tenants"
              title="Find and secure your next home"
              description="RentNowEasy helps tenants understand costs, avoid excessive agency fees, and reach landlords directly."
              steps={tenantSteps}
              accent="blue"
            />

            <JourneySection
              label="For landlords"
              title="List once and reach serious tenants"
              description="Publish your property, reduce vacancy time, and manage tenant interest from one platform."
              steps={landlordSteps}
              accent="emerald"
            />
          </div>
        </section>

        <section className="bg-[#070b1a] px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                Important rental guidance
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                Rent safely and confidently
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <SafetyCard
                title="Inspect before paying"
                description="Always visit and inspect the property before sending rent, fees, or deposits."
              />

              <SafetyCard
                title="Confirm the landlord"
                description="Ask questions, verify ownership or authority, and confirm all payment details."
              />

              <SafetyCard
                title="Agency fee is 10%"
                description="RentNowEasy promotes a fixed agency fee of 10% of annual rent. Do not pay more."
              />
            </div>
          </div>
        </section>

        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-blue-500/20 bg-gradient-to-r from-blue-600/20 via-[#0a1022] to-purple-600/20 p-8 text-center sm:p-12">
            <h2 className="text-3xl font-bold sm:text-5xl">
              Ready to start?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-300">
              Browse available homes or publish your vacant property and start
              reaching serious tenants.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/search"
                className="rounded-2xl bg-blue-600 px-6 py-4 text-sm font-semibold transition hover:bg-blue-500"
              >
                Find a Home
              </Link>

              <Link
                href="/add-listing"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold transition hover:bg-white/10"
              >
                Add a Property
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function JourneySection({
  label,
  title,
  description,
  steps,
  accent,
}: {
  label: string;
  title: string;
  description: string;
  steps: {
    number: string;
    title: string;
    description: string;
  }[];
  accent: "blue" | "emerald";
}) {
  const styles =
    accent === "blue"
      ? {
          wrapper: "border-blue-500/20 bg-blue-500/[0.04]",
          badge: "border-blue-500/30 bg-blue-500/10 text-blue-300",
          number: "bg-blue-600 text-white",
          line: "bg-blue-500/30",
        }
      : {
          wrapper: "border-emerald-500/20 bg-emerald-500/[0.04]",
          badge:
            "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
          number: "bg-emerald-500 text-[#04130f]",
          line: "bg-emerald-500/30",
        };

  return (
    <article
      className={`rounded-[2rem] border p-6 sm:p-8 ${styles.wrapper}`}
    >
      <span
        className={`inline-flex rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${styles.badge}`}
      >
        {label}
      </span>

      <h2 className="mt-5 text-3xl font-bold">{title}</h2>

      <p className="mt-4 leading-7 text-gray-400">{description}</p>

      <div className="mt-10">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="relative flex gap-5 pb-9 last:pb-0"
          >
            {index < steps.length - 1 && (
              <span
                className={`absolute left-[23px] top-12 h-[calc(100%-2rem)] w-px ${styles.line}`}
              />
            )}

            <div
              className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-bold ${styles.number}`}
            >
              {step.number}
            </div>

            <div>
              <h3 className="text-lg font-semibold">{step.title}</h3>

              <p className="mt-2 text-sm leading-7 text-gray-400">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function SafetyCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <article className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-xl">
        ✓
      </div>

      <h3 className="mt-6 text-xl font-bold">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-gray-400">{description}</p>
    </article>
  );
}