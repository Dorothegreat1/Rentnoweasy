const tenantSteps = [
  {
    number: "01",
    title: "Search for a home",
    description:
      "Use location, property type, bedrooms, and budget filters to find suitable listings.",
  },
  {
    number: "02",
    title: "Unlock landlord contact",
    description:
      "Subscribe and unlock the landlord’s verified contact details.",
  },
  {
    number: "03",
    title: "Inspect and move in",
    description:
      "Speak directly with the landlord, inspect the property, and complete your rental.",
  },
];

const landlordSteps = [
  {
    number: "01",
    title: "List your property",
    description:
      "Add property details, rent, location, photos, and availability.",
  },
  {
    number: "02",
    title: "Receive serious leads",
    description:
      "Interested tenants discover your property and unlock your contact.",
  },
  {
    number: "03",
    title: "Rent faster",
    description:
      "Reduce vacancy time and connect directly with suitable tenants.",
  },
];

function JourneyCard({
  title,
  subtitle,
  steps,
  accent,
}: {
  title: string;
  subtitle: string;
  steps: typeof tenantSteps;
  accent: "blue" | "emerald";
}) {
  const styles =
    accent === "blue"
      ? {
          border: "border-blue-500/20",
          background: "bg-blue-500/[0.05]",
          badge: "border-blue-500/30 bg-blue-500/10 text-blue-300",
          number: "bg-blue-600 text-white",
          line: "bg-blue-500/30",
        }
      : {
          border: "border-emerald-500/20",
          background: "bg-emerald-500/[0.05]",
          badge:
            "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
          number: "bg-emerald-500 text-[#04130f]",
          line: "bg-emerald-500/30",
        };

  return (
    <article
      className={`rounded-[2rem] border ${styles.border} ${styles.background} p-6 sm:p-8`}
    >
      <span
        className={`inline-flex rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${styles.badge}`}
      >
        {title}
      </span>

      <h3 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
        {subtitle}
      </h3>

      <div className="mt-8 space-y-0">
        {steps.map((step, index) => (
          <div key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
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

            <div className="pt-1">
              <h4 className="text-lg font-semibold text-white">
                {step.title}
              </h4>

              <p className="mt-2 text-sm leading-6 text-gray-400">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#070b1a] px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
      <div className="absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute right-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            How it works
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Simple for tenants. Effective for landlords.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-400">
            RentNowEasy gives both sides a clear path from property discovery to
            a completed rental.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <JourneyCard
            title="For tenants"
            subtitle="Find and secure your next home"
            steps={tenantSteps}
            accent="blue"
          />

          <JourneyCard
            title="For landlords"
            subtitle="List once and reach serious renters"
            steps={landlordSteps}
            accent="emerald"
          />
        </div>
      </div>
    </section>
  );
}