import Link from "next/link";

const companyLinks = [
  {
    label: "About RentNowEasy",
    href: "/about",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
  {
    label: "Privacy Policy",
    href: "/privacy",
  },
  {
    label: "Terms & Conditions",
    href: "/terms",
  },
];

const launchLinks = [
  {
    label: "Join Waitlist",
    href: "/waitlist#top",
  },
  {
    label: "Request Your Area",
    href: "/waitlist#launch-feedback",
  },
  {
    label: "Community Feedback",
    href: "/waitlist#community",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#03050d] px-4 pb-8 pt-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Link
              href="/waitlist"
              className="text-2xl font-bold tracking-tight text-white"
            >
              Rent<span className="text-blue-500">Now</span>Easy
            </Link>

            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400">
              A better way to discover rental homes, understand property costs,
              and connect directly with landlords in Nigeria.
            </p>

            <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-200">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-400" />
              </span>

              Launching soon
            </div>

            <div className="mt-7 space-y-2 text-sm text-gray-400">
              <a
                href="mailto:hello@rentnoweasy.com"
                className="block transition hover:text-white"
              >
                hello@rentnoweasy.com
              </a>

              <a
                href="tel:07032921824"
                className="block transition hover:text-white"
              >
                07032921824
              </a>

              <p>Nigeria 🇳🇬</p>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            <FooterColumn title="Company" links={companyLinks} />

            <FooterColumn title="Launch" links={launchLinks} />

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
                Follow us
              </h3>

              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href="https://instagram.com/rent_now_easy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 transition hover:text-white"
                  >
                    Instagram
                  </a>
                </li>

                <li>
                  <span className="text-sm text-gray-500">
                    Facebook — rent now easy
                  </span>
                </li>

                <li>
                  <span className="text-sm text-gray-500">
                    X — coming soon
                  </span>
                </li>

                <li>
                  <span className="text-sm text-gray-500">
                    LinkedIn — coming soon
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} RentNowEasy. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <span>Built for Nigeria 🇳🇬</span>
            <span>Launching Soon</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
        {title}
      </h3>

      <ul className="mt-5 space-y-3">
        {links.map((link) => (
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
  );
}