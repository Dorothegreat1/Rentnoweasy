"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const contactOptions = [
  {
    title: "Email us",
    value: "hello@rentnoweasy.com",
    href: "mailto:hello@rentnoweasy.com",
    description: "For general enquiries, partnerships, and platform support.",
  },
  {
    title: "Call us",
    value: "07032921824",
    href: "tel:07032921824",
    description: "Speak with the RentNowEasy team during business hours.",
  },
  {
    title: "Instagram",
    value: "@rentnoweasy",
    href: "https://instagram.com/rentnoweasy",
    description: "Follow product updates, new listings, and rental tips.",
  },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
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

      <main className="min-h-screen bg-[#050816] pt-20 text-white">
        <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-20 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Contact RentNowEasy
            </p>

            <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl">
              Have a question or need help?
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              Reach out about property listings, subscriptions, payments,
              landlord accounts, or anything else related to RentNowEasy.
            </p>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <div className="space-y-5">
                {contactOptions.map((option) => (
                  <a
                    key={option.title}
                    href={option.href}
                    target={
                      option.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      option.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group block rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-blue-500/40 hover:bg-white/[0.06]"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400">
                      {option.title}
                    </p>

                    <h2 className="mt-3 text-xl font-bold transition group-hover:text-blue-300">
                      {option.value}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-gray-400">
                      {option.description}
                    </p>
                  </a>
                ))}
              </div>

              <div className="mt-6 rounded-[1.75rem] border border-blue-500/20 bg-blue-500/10 p-6">
                <p className="text-sm font-semibold text-blue-200">
                  Rental safety reminder
                </p>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  Always inspect a property and verify the landlord before
                  making any payment.
                </p>
              </div>

              <Link
                href="/search"
                className="mt-6 inline-flex rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
              >
                Browse available properties
              </Link>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-[#090e1d] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.3)] sm:p-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-400">
                  Send a message
                </p>

                <h2 className="mt-4 text-3xl font-bold">
                  Tell us how we can help
                </h2>

                <p className="mt-4 leading-7 text-gray-400">
                  Complete the form and include as much detail as possible.
                </p>
              </div>

              {submitted ? (
                <div className="mt-8 rounded-[1.75rem] border border-emerald-500/20 bg-emerald-500/10 px-6 py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-2xl font-bold text-[#04130f]">
                    ✓
                  </div>

                  <h3 className="mt-5 text-2xl font-bold">
                    Message received
                  </h3>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                    Thank you for contacting RentNowEasy. Your message has been
                    recorded.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField label="Full name">
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Your full name"
                        className="h-13 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                      />
                    </FormField>

                    <FormField label="Email address">
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="you@example.com"
                        className="h-13 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                      />
                    </FormField>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField label="Phone number">
                      <input
                        type="tel"
                        name="phone"
                        placeholder="080..."
                        className="h-13 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                      />
                    </FormField>

                    <FormField label="Enquiry type">
                      <select
                        name="enquiryType"
                        required
                        defaultValue=""
                        className="h-13 w-full bg-transparent text-sm text-white outline-none"
                      >
                        <option value="" disabled className="bg-[#050816]">
                          Select an option
                        </option>
                        <option value="tenant" className="bg-[#050816]">
                          Tenant support
                        </option>
                        <option value="landlord" className="bg-[#050816]">
                          Landlord support
                        </option>
                        <option value="payment" className="bg-[#050816]">
                          Payment or subscription
                        </option>
                        <option value="listing" className="bg-[#050816]">
                          Property listing
                        </option>
                        <option value="partnership" className="bg-[#050816]">
                          Partnership
                        </option>
                        <option value="other" className="bg-[#050816]">
                          Other
                        </option>
                      </select>
                    </FormField>
                  </div>

                  <FormField label="Subject">
                    <input
                      type="text"
                      name="subject"
                      required
                      placeholder="What is your message about?"
                      className="h-13 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                    />
                  </FormField>

                  <FormField label="Message">
                    <textarea
                      name="message"
                      required
                      rows={7}
                      placeholder="Describe your enquiry..."
                      className="w-full resize-none bg-transparent text-sm leading-7 text-white outline-none placeholder:text-gray-600"
                    />
                  </FormField>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-2xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>

                  <p className="text-center text-xs leading-6 text-gray-500">
                    This form currently displays a confirmation message. We can
                    connect it to your email API next.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>

        <section className="bg-[#070b1a] px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                Common questions
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                You may find the answer here
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <HelpCard
                title="How do I contact a landlord?"
                description="Open a property, sign in, and use an available subscription unlock to reveal the landlord’s phone number."
              />

              <HelpCard
                title="How much is the agency fee?"
                description="RentNowEasy promotes a fixed agency fee of 10% of annual rent."
              />

              <HelpCard
                title="How do I list a property?"
                description="Create a landlord account, open the Add Listing page, complete the form, and publish your property."
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block rounded-2xl border border-white/10 bg-[#050816]/80 px-4 py-3 transition focus-within:border-blue-500/60">
      <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.17em] text-gray-500">
        {label}
      </span>

      {children}
    </label>
  );
}

function HelpCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <article className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-xl text-blue-300">
        ?
      </div>

      <h3 className="mt-6 text-xl font-bold">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-gray-400">{description}</p>
    </article>
  );
}