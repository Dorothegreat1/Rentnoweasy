import Image from "next/image";
import Link from "next/link";
import Badge from "@/components/ui/Badge";

const properties = [
  {
    id: 1,
    title: "Modern 3 Bedroom Apartment",
    location: "Warri, Delta State",
    price: "₦1,200,000",
    type: "Apartment",
    bedrooms: 3,
    bathrooms: 3,
    image: "/images/property-1.jpg",
  },
  {
    id: 2,
    title: "Clean Self Contain",
    location: "Lekki, Lagos",
    price: "₦750,000",
    type: "Self Contain",
    bedrooms: 1,
    bathrooms: 1,
    image: "/images/property-2.jpg",
  },
  {
    id: 3,
    title: "Luxury 4 Bedroom Duplex",
    location: "Asaba, Delta State",
    price: "₦2,500,000",
    type: "Duplex",
    bedrooms: 4,
    bathrooms: 4,
    image: "/images/property-3.jpg",
  },
];

function LocationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M12 21s6-5.1 6-11a6 6 0 1 0-12 0c0 5.9 6 11 6 11Z" />
      <circle cx="12" cy="10" r="2" />
    </svg>
  );
}

function BedIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M3 18v-7m0 4h18m0 3v-7M7 11V7h4a3 3 0 0 1 3 3v1" />
    </svg>
  );
}

function BathIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M4 13h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2Z" />
      <path d="M7 13V7a3 3 0 0 1 6 0" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}

export default function FeaturedProperties() {
  return (
    <section className="relative overflow-hidden bg-[#070b1a] px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-purple-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              Featured properties
            </p>

            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Homes worth seeing right now
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-400">
              Explore selected homes with transparent pricing, useful property
              details, and direct access to landlords.
            </p>
          </div>

          <Link
            href="/search"
            className="inline-flex w-fit items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-blue-500/40 hover:bg-blue-500/10"
          >
            Browse all properties
            <span>→</span>
          </Link>
        </div>

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {properties.map((property) => (
            <article
              key={property.id}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] shadow-[0_20px_70px_rgba(0,0,0,0.2)] transition duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-white/[0.07]"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                <div className="absolute left-4 top-4">
                  <Badge>Verified</Badge>
                </div>

                <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xl">
                  {property.type}
                </span>

                <button
                  type="button"
                  aria-label={`Save ${property.title}`}
                  className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/35 text-white backdrop-blur-xl transition hover:bg-white hover:text-[#08101f]"
                >
                  <HeartIcon />
                </button>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white transition group-hover:text-blue-300">
                  {property.title}
                </h3>

                <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                  <LocationIcon />
                  {property.location}
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300">
                    <BedIcon />
                    {property.bedrooms} bedrooms
                  </span>

                  <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300">
                    <BathIcon />
                    {property.bathrooms} bathrooms
                  </span>
                </div>

                <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-gray-500">
                      Annual rent
                    </p>

                    <p className="mt-1 text-2xl font-bold text-white">
                      {property.price}
                    </p>
                  </div>

                  <Link
                    href={`/property/${property.id}`}
                    className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
                  >
                    View details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}