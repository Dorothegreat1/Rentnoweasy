"use client";

import Link from "next/link";
import { useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";

const benefits = [
  "Unlock up to 5 landlord contacts",
  "Previously unlocked contacts remain accessible",
  "See complete property pricing before contacting",
  "Use your tenant dashboard to track remaining unlocks",
  "Secure payment processing through Paystack",
];

export default function SubscribePage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  async function startPayment() {
    setIsProcessing(true);
    setPaymentError("");

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError) {
        throw userError;
      }

      if (!userData.user) {
        window.location.href = "/login?redirect=/subscribe";
        return;
      }

      if (!userData.user.email) {
        throw new Error("Your account does not have an email address.");
      }

      const response = await fetch("/api/paystack/initialize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: userData.user.email,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Payment initialization failed.",
        );
      }

      const authorizationUrl = result?.data?.authorization_url;

      if (!authorizationUrl) {
        throw new Error("Paystack did not return a payment link.");
      }

      window.location.href = authorizationUrl;
    } catch (error) {
      console.error("Subscription payment error:", error);

      setPaymentError(
        error instanceof Error
          ? error.message
          : "We could not start the payment.",
      );

      setIsProcessing(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pt-20 text-white">
        <section className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-20 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                Tenant subscription
              </p>

              <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">
                Unlock landlord contacts when you find the right home.
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
                Subscribe once and receive five contact unlocks for properties
                you are seriously interested in.
              </p>
            </div>

            <div className="mx-auto mt-14 grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <section className="rounded-[2rem] border border-blue-500/30 bg-gradient-to-br from-blue-600/20 via-[#0a1022] to-purple-600/15 p-7 shadow-[0_40px_120px_rgba(0,0,0,0.35)] sm:p-10">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <span className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                      Contact unlock pack
                    </span>

                    <h2 className="mt-5 text-3xl font-bold">
                      5 landlord contact unlocks
                    </h2>

                    <p className="mt-4 max-w-xl leading-7 text-gray-400">
                      Use one unlock each time you reveal a new landlord’s
                      phone number.
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-sm text-gray-500">
                      One-time payment
                    </p>

                    <p className="mt-1 text-4xl font-bold">
                      ₦3,000
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-[#04130f]">
                        ✓
                      </span>

                      <p className="text-sm leading-6 text-gray-300">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>

                {paymentError && (
                  <div className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 p-4">
                    <p className="text-sm font-semibold text-red-200">
                      Payment could not be started
                    </p>

                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      {paymentError}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={startPayment}
                  disabled={isProcessing}
                  className="mt-8 w-full rounded-2xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isProcessing
                    ? "Preparing secure payment..."
                    : "Pay ₦3,000 with Paystack"}
                </button>

                <p className="mt-4 text-center text-xs leading-6 text-gray-500">
                  You will be redirected to Paystack to complete your payment
                  securely.
                </p>
              </section>

              <aside className="space-y-6">
                <article className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-7">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
                    How unlocks work
                  </p>

                  <div className="mt-6 space-y-6">
                    <Step
                      number="01"
                      title="Find a suitable home"
                      description="Browse listings and review the property details and full rental cost."
                    />

                    <Step
                      number="02"
                      title="Unlock the contact"
                      description="Open the property and reveal the landlord’s phone number."
                    />

                    <Step
                      number="03"
                      title="Arrange an inspection"
                      description="Speak with the landlord and inspect the property before paying."
                    />
                  </div>
                </article>

                <article className="rounded-[2rem] border border-emerald-500/20 bg-emerald-500/10 p-7">
                  <p className="text-sm font-semibold text-emerald-200">
                    Previously unlocked properties
                  </p>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    Opening the same property again should not deduct another
                    unlock from your subscription.
                  </p>
                </article>

                <article className="rounded-[2rem] border border-amber-500/20 bg-amber-500/10 p-7">
                  <p className="text-sm font-semibold text-amber-200">
                    Safety reminder
                  </p>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    Always inspect a property and verify the landlord before
                    making rent or fee payments.
                  </p>
                </article>
              </aside>
            </div>

            <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 text-center sm:flex-row sm:text-left">
              <div>
                <p className="font-semibold">
                  Not ready to subscribe?
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Continue browsing properties and subscribe later.
                </p>
              </div>

              <Link
                href="/search"
                className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
              >
                Browse Properties
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function Step({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-sm font-bold">
        {number}
      </div>

      <div>
        <h3 className="font-semibold">{title}</h3>

        <p className="mt-2 text-sm leading-6 text-gray-400">
          {description}
        </p>
      </div>
    </div>
  );
}