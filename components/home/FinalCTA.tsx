import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#050816] px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
      <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-r from-blue-600/20 via-[#0a1022] to-purple-600/20 p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)] sm:p-12 lg:p-16">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-300">
                Ready to get started?
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Find your next home or list your property today.
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-gray-300">
                RentNowEasy helps tenants search with confidence and gives
                landlords a faster way to reach serious renters.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href="/search"
                className="rounded-2xl bg-blue-600 px-6 py-4 text-center text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-500"
              >
                Start Searching
              </Link>

              <Link
                href="/add-listing"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-center text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
              >
                List Your Property
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}