import Image from "next/image";
import Link from "next/link";

const stats = [
  { value: "500+", label: "Verified listings" },
  { value: "200+", label: "Active landlords" },
  { value: "10%", label: "Agency fee cap" },
  { value: "24/7", label: "Property access" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050816] pt-20">
      <Image
        src="/images/hero-house.jpg"
        alt="Modern residential property in Nigeria"
        fill
        priority
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-[#050816]/45" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050816] via-[#050816]/90 to-[#050816]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-[#050816]/30" />

      <div className="absolute -left-32 top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute bottom-20 right-0 h-80 w-80 rounded-full bg-purple-600/15 blur-[110px]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-4xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-100 shadow-lg shadow-blue-950/20 backdrop-blur-xl">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-400" />
              </span>
              Fair agency fees. Direct landlord access.
            </div>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
              Find a home you’ll love,
              <span className="block bg-gradient-to-r from-blue-400 via-blue-500 to-purple-400 bg-clip-text text-transparent">
                without the usual rental stress.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
              Search quality yearly rentals across Nigeria, compare total costs,
              and connect directly with landlords through one trusted platform.
            </p>

            <div className="mt-9 max-w-5xl rounded-[2rem] border border-white/15 bg-[#09101f]/85 p-3 shadow-[0_30px_100px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-4">
              <div className="mb-4 flex items-center gap-2 px-1">
                <button
                  type="button"
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20"
                >
                  Yearly rent
                </button>

                <button
                  type="button"
                  className="rounded-xl px-5 py-2.5 text-sm font-medium text-gray-400 transition hover:bg-white/5 hover:text-white"
                >
                  Shortlet
                </button>
              </div>

              <div className="grid gap-3 lg:grid-cols-[1.6fr_1fr_1fr_auto]">
                <label className="group rounded-2xl border border-white/10 bg-[#050816]/90 px-4 py-3 transition focus-within:border-blue-500/60 focus-within:bg-[#08101f]">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                    Location
                  </span>

                  <input
                    type="text"
                    placeholder="City, area or state"
                    className="mt-1 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                  />
                </label>

                <label className="rounded-2xl border border-white/10 bg-[#050816]/90 px-4 py-3 transition focus-within:border-blue-500/60">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                    Property type
                  </span>

                  <select className="mt-1 w-full bg-transparent text-sm text-white outline-none">
                    <option className="bg-[#050816]">Any type</option>
                    <option className="bg-[#050816]">Apartment</option>
                    <option className="bg-[#050816]">Self contain</option>
                    <option className="bg-[#050816]">Duplex</option>
                    <option className="bg-[#050816]">Bungalow</option>
                  </select>
                </label>

                <label className="rounded-2xl border border-white/10 bg-[#050816]/90 px-4 py-3 transition focus-within:border-blue-500/60">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                    Budget
                  </span>

                  <select className="mt-1 w-full bg-transparent text-sm text-white outline-none">
                    <option className="bg-[#050816]">Any budget</option>
                    <option className="bg-[#050816]">Below ₦500k</option>
                    <option className="bg-[#050816]">₦500k – ₦1m</option>
                    <option className="bg-[#050816]">₦1m – ₦2m</option>
                    <option className="bg-[#050816]">Above ₦2m</option>
                  </select>
                </label>

                <Link
                  href="/search"
                  className="flex min-h-16 items-center justify-center rounded-2xl bg-blue-600 px-7 text-sm font-semibold text-white shadow-xl shadow-blue-600/25 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-blue-500/30"
                >
                  Search homes
                </Link>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Direct landlord contacts
              </span>

              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                Transparent rental costs
              </span>

              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                Built for Nigerian renters
              </span>
            </div>

            <div className="mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-4 backdrop-blur-xl"
                >
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="mt-1 text-xs leading-5 text-gray-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative ml-auto max-w-md">
              <div className="absolute -left-8 top-12 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/[0.08] p-3 shadow-[0_40px_120px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
                <div className="relative h-[520px] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="/images/featured-home.jpg"
                    alt="Featured modern apartment"
                    fill
                    className="object-cover transition duration-700 hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3 py-2 text-xs font-semibold text-white backdrop-blur-xl">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Verified listing
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-sm font-medium text-blue-200">
                      Featured in Warri
                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-white">
                      Modern 3 Bedroom Apartment
                    </h2>

                    <p className="mt-2 text-sm text-gray-300">
                      Warri, Delta State
                    </p>

                    <div className="mt-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.16em] text-gray-400">
                          Annual rent
                        </p>

                        <p className="mt-1 text-2xl font-bold text-white">
                          ₦1,200,000
                        </p>
                      </div>

                      <Link
                        href="/property/1"
                        className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#08101f] transition hover:bg-blue-50"
                      >
                        View property
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-10 hidden rounded-2xl border border-white/15 bg-[#08101f]/90 p-4 shadow-2xl backdrop-blur-xl xl:block">
                <p className="text-xs uppercase tracking-[0.16em] text-gray-500">
                  Fair agency fee
                </p>

                <p className="mt-1 text-xl font-bold text-white">Only 10%</p>
              </div>

              <div className="absolute -right-8 top-20 hidden rounded-2xl border border-white/15 bg-[#08101f]/90 p-4 shadow-2xl backdrop-blur-xl xl:block">
                <p className="text-xs uppercase tracking-[0.16em] text-gray-500">
                  Listing status
                </p>

                <p className="mt-1 font-semibold text-emerald-300">
                  Available now
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050816] to-transparent" />
    </section>
  );
}