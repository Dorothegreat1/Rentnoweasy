import Link from "next/link";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Search Properties", href: "/search" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "For Tenants",
    links: [
      { label: "Create Account", href: "/signup" },
      { label: "Login", href: "/login" },
      { label: "Saved Properties", href: "/favorites" },
      { label: "Subscription", href: "/subscribe" },
    ],
  },
  {
    title: "For Landlords",
    links: [
      { label: "List Property", href: "/add-listing" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Manage Listings", href: "/dashboard/properties" },
      { label: "Landlord Guide", href: "/how-it-works" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#03050d] px-4 pb-8 pt-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight text-white"
            >
              Rent<span className="text-blue-500">Now</span>Easy
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
              A modern rental platform helping Nigerians find homes, understand
              rental costs, and connect directly with landlords.
            </p>

            <div className="mt-6 rounded-2xl border border-blue-500/20 bg-blue-500/10 px-5 py-4">
              <p className="text-sm font-semibold text-blue-200">
                Agency fee is 10% of rent. Don’t pay more.
              </p>
            </div>

            <div className="mt-6 space-y-2 text-sm text-gray-400">
              <p>hello@rentnoweasy.com</p>
              <p>07032921824</p>
              <p>@rentnoweasy</p>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
                  {column.title}
                </h3>

                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-gray-400 transition hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} RentNowEasy. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>

            <Link href="/terms" className="transition hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}