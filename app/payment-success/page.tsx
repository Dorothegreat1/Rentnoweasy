"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";

export default function PaymentSuccessPage() {
  const [unlocksRemaining, setUnlocksRemaining] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadSubscription() {
      const { data: userData } = await supabase.auth.getUser();

      if (!isMounted) {
        return;
      }

      if (!userData.user) {
        setIsLoading(false);
        return;
      }

      const { data: subscription } = await supabase
        .from("subscriptions")
        .select("unlocks_remaining")
        .eq("user_id", userData.user.id)
        .maybeSingle();

      if (!isMounted) {
        return;
      }

      setUnlocksRemaining(subscription?.unlocks_remaining ?? 5);
      setIsLoading(false);
    }

    loadSubscription();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <Navbar />

      <main className="flex min-h-screen items-center bg-[#050816] px-4 pb-24 pt-32 text-white sm:px-6 lg:px-8">
        <section className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-[2rem] border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-[#090e1d] to-blue-500/10 p-7 shadow-[0_40px_120px_rgba(0,0,0,0.4)] sm:p-12">
          <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-[120px]" />
          <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />

          <div className="relative text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-emerald-500 text-4xl font-bold text-[#04130f] shadow-lg shadow-emerald-500/20">
              ✓
            </div>

            <p className="mt-7 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
              Payment successful
            </p>

            <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
              Your contact unlocks are ready.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              Your subscription payment has been received. You can now unlock
              landlord contact details for properties you want to inspect.
            </p>

            <div className="mx-auto mt-10 max-w-sm rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                Unlocks remaining
              </p>

              <p className="mt-3 text-6xl font-bold text-white">
                {isLoading ? "..." : unlocksRemaining ?? 5}
              </p>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Each new landlord contact uses one unlock.
              </p>
            </div>

            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/search"
                className="rounded-2xl bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Browse Properties
              </Link>

              <Link
                href="/dashboard"
                className="rounded-2xl border border-white/10 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View Dashboard
              </Link>
            </div>

            <div className="mx-auto mt-10 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
              <InfoCard
                number="01"
                title="Choose a property"
                description="Open a listing that matches your location and budget."
              />

              <InfoCard
                number="02"
                title="Unlock the contact"
                description="Reveal the landlord’s phone number from the property page."
              />

              <InfoCard
                number="03"
                title="Arrange inspection"
                description="Inspect the property before making any rental payment."
              />
            </div>

            <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-amber-500/20 bg-amber-500/10 p-5">
              <p className="text-sm font-semibold text-amber-200">
                Safety reminder
              </p>

              <p className="mt-2 text-sm leading-7 text-gray-400">
                Always inspect the property, verify the landlord, and confirm all
                payment information before transferring money.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function InfoCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <article className="rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xs font-bold">
        {number}
      </div>

      <h2 className="mt-4 font-semibold text-white">{title}</h2>

      <p className="mt-2 text-sm leading-6 text-gray-400">
        {description}
      </p>
    </article>
  );
}