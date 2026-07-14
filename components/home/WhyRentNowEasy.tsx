const features = [
  {
    title: "Direct Landlord Contact",
    description:
      "Connect directly with property owners after unlocking their verified contact details.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-7 w-7"
      >
        <path d="M4 5h16v12H8l-4 3V5Z" />
        <path d="M8 9h8M8 13h5" />
      </svg>
    ),
  },
  {
    title: "Only 10% Agency Fee",
    description:
      "Know exactly what you should pay. Agency fees remain fixed at 10% of annual rent.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-7 w-7"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M8 16 16 8" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <circle cx="15.5" cy="15.5" r="1.5" />
      </svg>
    ),
  },
  {
    title: "Verified Listings",
    description:
      "Browse structured property listings with clear pricing, photos, and availability information.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-7 w-7"
      >
        <path d="m12 3 7 3v5c0 4.8-2.8 8-7 10-4.2-2-7-5.2-7-10V6l7-3Z" />
        <path d="m9 12 2 2 4-5" />
      </svg>
    ),
  },
  {
    title: "Built for Nigeria",
    description:
      "Search homes using Nigerian states, cities, areas, property types, and yearly budgets.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-7 w-7"
      >
        <path d="M12 21s6-5.1 6-11a6 6 0 1 0-12 0c0 5.9 6 11 6 11Z" />
        <circle cx="12" cy="10" r="2" />
      </svg>
    ),
  },
];

export default function WhyRentNowEasy() {
  return (
    <section className="relative overflow-hidden bg-[#050816] px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            Why RentNowEasy
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Renting should be simple and transparent
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-400">
            Everything you need to search confidently, understand rental costs,
            and connect with landlords.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group flex min-h-[250px] flex-col items-center rounded-[1.75rem] border border-white/10 bg-[#0a0f20] px-5 py-7 text-center shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-[#0d1428]"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                {feature.icon}
              </div>

              <h3 className="mt-6 text-lg font-bold text-white">
                {feature.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                {feature.description}
              </p>

              <div className="mt-auto pt-7">
                <span className="inline-block h-1 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <div className="rounded-full border border-blue-500/20 bg-blue-500/10 px-6 py-3 text-center text-sm font-semibold text-blue-200">
            Agency fee is 10% of rent — don’t pay more.
          </div>
        </div>
      </div>
    </section>
  );
}