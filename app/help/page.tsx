"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const helpTopics = [
  {
    title: "Finding a property",
    description:
      "Learn how to search, filter listings, compare costs, and open property details.",
    href: "/search",
    icon: "🏠",
  },
  {
    title: "Contact unlocks",
    description:
      "Understand subscriptions, remaining unlocks, and previously unlocked landlord contacts.",
    href: "/dashboard/unlocks",
    icon: "🔓",
  },
  {
    title: "Payments",
    description:
      "Get help with Paystack payments, failed transactions, and subscription activation.",
    href: "/pricing",
    icon: "💳",
  },
  {
    title: "Property listings",
    description:
      "Guidance for landlords creating, editing, publishing, and managing properties.",
    href: "/add-listing",
    icon: "📋",
  },
  {
    title: "Messages",
    description:
      "Learn how to contact users and continue property conversations.",
    href: "/inbox",
    icon: "💬",
  },
  {
    title: "Account settings",
    description:
      "Update your personal information, password, phone number, and account preferences.",
    href: "/settings",
    icon: "⚙️",
  },
];

const commonQuestions = [
  {
    question: "How do I unlock a landlord’s phone number?",
    answer:
      "Open a property page and select Unlock Landlord Contact. One unlock will be deducted only when you reveal a new property contact.",
  },
  {
    question: "My payment was successful, but my unlocks are missing.",
    answer:
      "First refresh your dashboard. If the unlocks still do not appear, contact support with your payment email and Paystack reference.",
  },
  {
    question: "Can I reuse an unlocked contact?",
    answer:
      "Yes. Opening the same property again should reveal the landlord’s phone number without deducting another unlock.",
  },
  {
    question: "How do I report a suspicious property?",
    answer:
      "Send the property title or link through the support form and explain why you believe the listing may be inaccurate or unsafe.",
  },
];

export default function HelpPage() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSupportRequest(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 800));

    setSubmitted(true);
    setIsSubmitting(false);
    event.currentTarget.reset();
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pb-24 pt-28 text-white">
        <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-12 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-5xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Help & support
            </p>

            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
              How can we help you?
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              Find answers, browse support topics, or send the RentNowEasy team
              a detailed support request.
            </p>

            <div className="mx-auto mt-9 max-w-2xl rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-3">
              <input
                type="search"
                placeholder="Search help topics"
                className="h-14 w-full rounded-xl border border-white/10 bg-[#080d1a] px-5 text-sm text-white outline-none placeholder:text-gray-600 focus:border-blue-500"
              />
            </div>
          </div>
        </section>

        <section className="mt-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                Support topics
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                Choose what you need help with
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {helpTopics.map((topic) => (
                <Link
                  key={topic.title}
                  href={topic.href}
                  className="group rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 transition hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.06]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
                    {topic.icon}
                  </div>

                  <h3 className="mt-6 text-xl font-bold transition group-hover:text-blue-300">
                    {topic.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {topic.description}
                  </p>

                  <span className="mt-6 inline-flex text-sm font-semibold text-blue-400">
                    View help →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-24 bg-[#070b1a] px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                Common questions
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                Quick answers before you contact support
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-gray-400">
                These are some of the most common questions from RentNowEasy
                tenants and landlords.
              </p>

              <Link
                href="/faq"
                className="mt-7 inline-flex rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
              >
                View all FAQs
              </Link>
            </div>

            <div className="space-y-4">
              {commonQuestions.map((item, index) => {
                const isOpen = openQuestion === index;

                return (
                  <article
                    key={item.question}
                    className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.035]"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenQuestion((current) =>
                          current === index ? null : index,
                        )
                      }
                      className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                    >
                      <h3 className="font-semibold text-white">
                        {item.question}
                      </h3>

                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg transition ${
                          isOpen ? "rotate-45 bg-blue-600" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-white/10 px-6 py-5 text-sm leading-7 text-gray-400">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                Contact support
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                Still need assistance?
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-gray-400">
                Send us the details of the problem. Include a property title,
                payment reference, or account email where relevant.
              </p>

              <div className="mt-8 space-y-4">
                <ContactCard
                  label="Email"
                  value="hello@rentnoweasy.com"
                  href="mailto:hello@rentnoweasy.com"
                />

                <ContactCard
                  label="Phone"
                  value="07032921824"
                  href="tel:07032921824"
                />

                <ContactCard
                  label="Instagram"
                  value="@rentnoweasy"
                  href="https://instagram.com/rentnoweasy"
                />
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-[#090e1d] p-6 sm:p-8">
              {submitted ? (
                <div className="flex min-h-[420px] items-center justify-center text-center">
                  <div>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-2xl font-bold text-[#04130f]">
                      ✓
                    </div>

                    <h2 className="mt-6 text-3xl font-bold">
                      Support request received
                    </h2>

                    <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-gray-400">
                      Your request has been recorded. The support team can
                      review the information you submitted.
                    </p>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
                    >
                      Send another request
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSupportRequest}
                  className="space-y-5"
                >
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                      Support request
                    </p>

                    <h2 className="mt-4 text-2xl font-bold">
                      Describe the issue
                    </h2>
                  </div>

                  <SupportField label="Full name">
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your full name"
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                    />
                  </SupportField>

                  <SupportField label="Email address">
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                    />
                  </SupportField>

                  <SupportField label="Support category">
                    <select
                      name="category"
                      required
                      defaultValue=""
                      className="w-full bg-transparent text-sm text-white outline-none"
                    >
                      <option value="" disabled className="bg-[#050816]">
                        Select a category
                      </option>
                      <option value="account" className="bg-[#050816]">
                        Account
                      </option>
                      <option value="payment" className="bg-[#050816]">
                        Payment
                      </option>
                      <option value="subscription" className="bg-[#050816]">
                        Subscription
                      </option>
                      <option value="property" className="bg-[#050816]">
                        Property listing
                      </option>
                      <option value="message" className="bg-[#050816]">
                        Messages
                      </option>
                      <option value="safety" className="bg-[#050816]">
                        Safety concern
                      </option>
                    </select>
                  </SupportField>

                  <SupportField label="Subject">
                    <input
                      type="text"
                      name="subject"
                      required
                      placeholder="Brief summary of the issue"
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                    />
                  </SupportField>

                  <SupportField label="Message">
                    <textarea
                      name="message"
                      required
                      rows={7}
                      placeholder="Explain what happened and include any useful details."
                      className="w-full resize-none bg-transparent text-sm leading-7 text-white outline-none placeholder:text-gray-600"
                    />
                  </SupportField>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-2xl bg-blue-600 px-6 py-4 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting
                      ? "Submitting request..."
                      : "Submit support request"}
                  </button>

                  <p className="text-center text-xs leading-6 text-gray-500">
                    This form currently shows a confirmation only. It can later
                    be connected to the support database or email endpoint.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function ContactCard({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="block rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-5 transition hover:border-blue-500/40"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.17em] text-gray-500">
        {label}
      </p>

      <p className="mt-2 font-semibold text-white">{value}</p>
    </a>
  );
}

function SupportField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block rounded-2xl border border-white/10 bg-[#050816]/80 px-4 py-4 transition focus-within:border-blue-500/60">
      <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.17em] text-gray-500">
        {label}
      </span>

      {children}
    </label>
  );
}