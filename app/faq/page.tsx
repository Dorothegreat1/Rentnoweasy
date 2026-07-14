"use client";

import { useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const faqs = [
  {
    category: "Tenants",
    question: "How do I search for a property?",
    answer:
      "Go to the Search page and filter listings by location, property type, bedrooms, furnishing, and yearly budget.",
  },
  {
    category: "Tenants",
    question: "How do I contact a landlord?",
    answer:
      "Open a property page, sign in, and use an available contact unlock. If you do not have an active subscription or unlock remaining, you will be directed to payment.",
  },
  {
    category: "Tenants",
    question: "How much is the agency fee?",
    answer:
      "RentNowEasy promotes an agency fee of 10% of the annual rent. Tenants should not pay more than the amount displayed on the property page.",
  },
  {
    category: "Tenants",
    question: "Should I pay before inspecting the property?",
    answer:
      "No. Always inspect the property, confirm the landlord or authorized representative, and verify all payment details before sending money.",
  },
  {
    category: "Landlords",
    question: "How do I list a property?",
    answer:
      "Create a landlord account, open the Add Listing page, enter the property details, upload images, provide pricing information, and publish the listing.",
  },
  {
    category: "Landlords",
    question: "Is it free to list a property?",
    answer:
      "The current RentNowEasy model allows landlords to list properties for free while tenants subscribe to unlock landlord contact details.",
  },
  {
    category: "Landlords",
    question: "How do tenants reach me?",
    answer:
      "Interested tenants can discover your property, open the listing, and unlock the phone number you provided during listing creation.",
  },
  {
    category: "Landlords",
    question: "Can I mark a property as rented?",
    answer:
      "Yes. Landlords can change a listing status between available and rented from the property management area of the dashboard.",
  },
  {
    category: "Payments",
    question: "What happens after I pay for a subscription?",
    answer:
      "Once payment is verified, your subscription is created or updated and contact unlocks are added to your account.",
  },
  {
    category: "Payments",
    question: "How many contacts can I unlock?",
    answer:
      "The current subscription plan grants five contact unlocks after successful payment.",
  },
  {
    category: "Payments",
    question: "Will opening the same property use another unlock?",
    answer:
      "No. If you have already unlocked a property, opening it again should reveal the contact without deducting another unlock.",
  },
  {
    category: "Account",
    question: "Do I need an account to browse properties?",
    answer:
      "You can browse public listings without signing in, but you need an account to unlock landlord contacts, save properties, send messages, or manage listings.",
  },
  {
    category: "Account",
    question: "What is the difference between a tenant and landlord account?",
    answer:
      "Tenant accounts focus on searching, saving, subscribing, and unlocking contacts. Landlord accounts can publish, edit, and manage property listings.",
  },
  {
    category: "Safety",
    question: "Does RentNowEasy own the listed properties?",
    answer:
      "No. RentNowEasy is a marketplace that connects tenants with landlords. Users should independently inspect and verify properties before completing a rental.",
  },
];

const categories = ["All", "Tenants", "Landlords", "Payments", "Account", "Safety"];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  const visibleFaqs =
    activeCategory === "All"
      ? faqs
      : faqs.filter((faq) => faq.category === activeCategory);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pt-20 text-white">
        <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-16 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Frequently asked questions
            </p>

            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
              Answers about renting, listing, and using RentNowEasy.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              Find answers about properties, landlord contacts, subscriptions,
              payments, accounts, and rental safety.
            </p>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setOpenQuestion(null);
                  }}
                  className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                    activeCategory === category
                      ? "border-blue-500 bg-blue-600 text-white"
                      : "border-white/10 bg-white/[0.04] text-gray-400 hover:border-blue-500/40 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mt-12 space-y-4">
              {visibleFaqs.map((faq, index) => {
                const isOpen = openQuestion === index;

                return (
                  <article
                    key={`${activeCategory}-${faq.question}`}
                    className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.035]"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenQuestion((current) =>
                          current === index ? null : index,
                        )
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left sm:px-7"
                    >
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                          {faq.category}
                        </p>

                        <h2 className="mt-2 text-base font-semibold text-white sm:text-lg">
                          {faq.question}
                        </h2>
                      </div>

                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xl transition ${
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
                        <p className="border-t border-white/10 px-6 py-5 text-sm leading-7 text-gray-400 sm:px-7">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-12 rounded-[2rem] border border-blue-500/20 bg-gradient-to-r from-blue-600/15 via-[#0a1022] to-purple-600/15 p-8 text-center sm:p-10">
              <h2 className="text-2xl font-bold sm:text-3xl">
                Still need help?
              </h2>

              <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-400">
                Send a message to the RentNowEasy team for help with your
                account, listing, payment, or subscription.
              </p>

              <a
                href="/contact"
                className="mt-7 inline-flex rounded-2xl bg-blue-600 px-6 py-4 text-sm font-semibold transition hover:bg-blue-500"
              >
                Contact Support
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}