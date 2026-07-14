import Link from "next/link";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const values = [
  {
    title: "Transparency",
    description:
      "Renters should understand the real cost of a property before making contact or payment.",
  },
  {
    title: "Fairness",
    description:
      "We promote a clear 10% agency-fee standard and discourage excessive charges.",
  },
  {
    title: "Direct access",
    description:
      "Tenants should be able to reach landlords faster without unnecessary barriers.",
  },
  {
    title: "Local relevance",
    description:
      "RentNowEasy is designed around yearly rent, Nigerian locations, and local rental habits.",
  },
];

const milestones = [
  {
    number: "01",
    title: "Make listings easier to understand",
    description:
      "Present rent, fees, location, property details, and availability in one clear format.",
  },
  {
    number: "02",
    title: "Reduce rental stress",
    description:
      "Give tenants better search tools and help landlords reach serious renters faster.",
  },
  {
    number: "03",
    title: "Build trust over time",
    description:
      "Improve landlord verification, listing quality, safety guidance, and platform accountability.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pt-20 text-white">
        <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-20 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                About RentNowEasy
              </p>

              <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
                We are building a simpler way to rent homes in Nigeria.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
                RentNowEasy helps tenants discover yearly rental properties,
                understand the true cost, and connect directly with landlords
                through one clear and modern platform.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/search"
                  className="rounded-2xl bg-blue-600 px-6 py-4 text-center text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
                >
                  Browse Properties
                </Link>

                <Link
                  href="/add-listing"
                  className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-center text-sm font-semibold transition hover:bg-white/10"
                >
                  List Your Property
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-blue-500/10 via-white/[0.04] to-purple-500/10 p-7 shadow-[0_40px_120px_rgba(0,0,0,0.3)] sm:p-9">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">
                Our core promise
              </p>

              <p className="mt-5 text-3xl font-bold leading-tight">
                Agency fee is 10% of rent. Don’t pay more.
              </p>

              <p className="mt-5 leading-8 text-gray-400">
                We believe tenants should see rental costs clearly and landlords
                should be able to reach serious renters without unnecessary
                friction.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <Stat value="10%" label="Agency-fee standard" />
                <Stat value="Direct" label="Landlord access" />
                <Stat value="Yearly" label="Rental focus" />
                <Stat value="Nigeria" label="Built locally" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#070b1a] px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                Why we exist
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                The rental process should be clearer for everyone.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-400">
                RentNowEasy is focused on the problems tenants and landlords face
                every day: unclear charges, hard-to-find listings, wasted time,
                and limited direct access.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <article
                  key={value.title}
                  className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 transition hover:-translate-y-1 hover:border-blue-500/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-lg font-bold text-blue-300">
                    ✓
                  </div>

                  <h3 className="mt-6 text-xl font-bold">{value.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {value.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                What we are building
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                A rental platform that gets better as trust grows.
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-gray-400">
                RentNowEasy is being built in phases. The goal is to create a
                dependable property marketplace that helps both sides make
                faster, safer, and better-informed decisions.
              </p>
            </div>

            <div className="space-y-5">
              {milestones.map((milestone) => (
                <article
                  key={milestone.number}
                  className="flex gap-5 rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-sm font-bold">
                    {milestone.number}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold">{milestone.title}</h3>

                    <p className="mt-3 text-sm leading-7 text-gray-400">
                      {milestone.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#070b1a] px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-blue-500/20 bg-gradient-to-r from-blue-600/20 via-[#0a1022] to-purple-600/20 p-8 text-center sm:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-300">
              Join the platform
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
              Find a home or put your property in front of serious renters.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-300">
              RentNowEasy is designed to make yearly renting in Nigeria easier,
              clearer, and more direct.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/search"
                className="rounded-2xl bg-blue-600 px-6 py-4 text-sm font-semibold transition hover:bg-blue-500"
              >
                Search Homes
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

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <p className="text-xl font-bold">{value}</p>
      <p className="mt-1 text-xs leading-5 text-gray-500">{label}</p>
    </div>
  );
}