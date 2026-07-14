"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";
import { getPropertyImage } from "@/lib/propertyHelpers";

type UnlockRecord = {
  id: string;
  property_id: string;
  created_at: string | null;
};

type PropertyRecord = {
  id: string;
  title: string | null;
  location: string | null;
  rent_amount: number | string | null;
  price?: number | string | null;
  images: unknown;
  landlord_phone: string | null;
  property_type: string | null;
};

type UnlockedProperty = {
  unlockId: string;
  propertyId: string;
  title: string;
  location: string;
  price: number;
  image: string;
  phone: string;
  type: string;
  unlockedAt: string | null;
};

export default function UnlockHistoryPage() {
  const [properties, setProperties] = useState<UnlockedProperty[]>([]);
  const [unlocksRemaining, setUnlocksRemaining] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadUnlockHistory() {
      setIsLoading(true);
      setLoadError("");

      try {
        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError) {
          throw userError;
        }

        if (!userData.user) {
          window.location.href = "/login?redirect=/dashboard/unlocks";
          return;
        }

        const userId = userData.user.id;

        const [unlockResponse, subscriptionResponse] = await Promise.all([
          supabase
            .from("contact_unlocks")
            .select("id, property_id, created_at")
            .eq("user_id", userId)
            .order("created_at", { ascending: false }),

          supabase
            .from("subscriptions")
            .select("unlocks_remaining")
            .eq("user_id", userId)
            .maybeSingle(),
        ]);

        if (unlockResponse.error) {
          throw unlockResponse.error;
        }

        const unlockRecords = (unlockResponse.data || []) as UnlockRecord[];

        const propertyIds = Array.from(
          new Set(
            unlockRecords
              .map((record) => record.property_id)
              .filter(Boolean),
          ),
        );

        let propertyRecords: PropertyRecord[] = [];

        if (propertyIds.length > 0) {
          const { data, error } = await supabase
            .from("properties")
            .select(
              `
                id,
                title,
                location,
                rent_amount,
                price,
                images,
                landlord_phone,
                property_type
              `,
            )
            .in("id", propertyIds);

          if (error) {
            throw error;
          }

          propertyRecords = (data || []) as PropertyRecord[];
        }

        const propertyMap = new Map(
          propertyRecords.map((property) => [
            String(property.id),
            property,
          ]),
        );

        const formattedProperties: UnlockedProperty[] = unlockRecords.map(
          (unlock) => {
            const property = propertyMap.get(String(unlock.property_id));

            return {
              unlockId: String(unlock.id),
              propertyId: String(unlock.property_id),
              title: property?.title || "Property unavailable",
              location: property?.location || "Location unavailable",
              price: Number(
                property?.rent_amount ?? property?.price ?? 0,
              ),
              image: getPropertyImage(property?.images),
              phone: property?.landlord_phone || "Contact unavailable",
              type: property?.property_type || "Property",
              unlockedAt: unlock.created_at,
            };
          },
        );

        if (!isMounted) {
          return;
        }

        setProperties(formattedProperties);
        setUnlocksRemaining(
          Number(subscriptionResponse.data?.unlocks_remaining) || 0,
        );
      } catch (error) {
        console.error("Failed to load unlock history:", error);

        if (isMounted) {
          setLoadError("We could not load your unlocked contacts.");
          setProperties([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadUnlockHistory();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProperties = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return properties;
    }

    return properties.filter(
      (property) =>
        property.title.toLowerCase().includes(query) ||
        property.location.toLowerCase().includes(query) ||
        property.type.toLowerCase().includes(query),
    );
  }, [properties, searchQuery]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pb-24 pt-28 text-white">
        <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-12 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Tenant dashboard
            </p>

            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  Unlocked landlord contacts
                </h1>

                <p className="mt-4 max-w-2xl leading-8 text-gray-400">
                  Revisit properties you unlocked and contact their landlords
                  without using another unlock.
                </p>
              </div>

              <Link
                href="/search"
                className="w-fit rounded-2xl bg-blue-600 px-6 py-3.5 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Find more properties
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <StatCard
                label="Unlocks remaining"
                value={isLoading ? "..." : String(unlocksRemaining)}
                description="Available for new properties"
              />

              <StatCard
                label="Total unlocked"
                value={isLoading ? "..." : String(properties.length)}
                description="Previously unlocked contacts"
              />

              <StatCard
                label="Subscription"
                value={
                  isLoading
                    ? "..."
                    : unlocksRemaining > 0
                      ? "Active"
                      : "No unlocks"
                }
                description={
                  unlocksRemaining > 0
                    ? "You can unlock more contacts"
                    : "Purchase more unlocks when needed"
                }
              />
            </div>

            <div className="mt-10 flex flex-col gap-4 rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-white">Contact history</p>

                <p className="mt-1 text-sm text-gray-500">
                  Search your previously unlocked properties.
                </p>
              </div>

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search title or location"
                className="h-12 w-full rounded-xl border border-white/10 bg-[#080d1a] px-4 text-sm text-white outline-none placeholder:text-gray-600 focus:border-blue-500 sm:max-w-sm"
              />
            </div>
          </div>
        </section>

        <section className="mt-8 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {isLoading ? (
              <UnlockHistorySkeleton />
            ) : loadError ? (
              <div className="rounded-[2rem] border border-red-500/20 bg-red-500/[0.05] px-6 py-16 text-center">
                <h2 className="text-2xl font-bold">
                  Unlock history could not be loaded
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                  {loadError}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
                >
                  Try again
                </button>
              </div>
            ) : filteredProperties.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filteredProperties.map((property) => (
                  <article
                    key={property.unlockId}
                    className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={property.image}
                        alt={property.title}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                      <span className="absolute left-4 top-4 rounded-full bg-emerald-500/90 px-3 py-1.5 text-xs font-semibold text-white">
                        Contact unlocked
                      </span>

                      <span className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                        {property.type}
                      </span>
                    </div>

                    <div className="p-6">
                      <h2 className="text-xl font-bold transition group-hover:text-blue-300">
                        {property.title}
                      </h2>

                      <p className="mt-2 text-sm text-gray-400">
                        {property.location}
                      </p>

                      <div className="mt-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.17em] text-emerald-300">
                          Landlord contact
                        </p>

                        {property.phone === "Contact unavailable" ? (
                          <p className="mt-2 text-lg font-bold text-gray-300">
                            {property.phone}
                          </p>
                        ) : (
                          <a
                            href={`tel:${property.phone}`}
                            className="mt-2 block text-2xl font-bold text-white"
                          >
                            {property.phone}
                          </a>
                        )}
                      </div>

                      <div className="mt-5 flex items-end justify-between gap-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.16em] text-gray-500">
                            Annual rent
                          </p>

                          <p className="mt-1 text-xl font-bold">
                            ₦{property.price.toLocaleString()}
                          </p>
                        </div>

                        <p className="text-right text-xs leading-5 text-gray-500">
                          Unlocked
                          <br />
                          {formatDate(property.unlockedAt)}
                        </p>
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                        <Link
                          href={`/property/${property.propertyId}`}
                          className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-sm font-semibold transition hover:bg-white/10"
                        >
                          View property
                        </Link>

                        {property.phone === "Contact unavailable" ? (
                          <button
                            type="button"
                            disabled
                            className="cursor-not-allowed rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold opacity-50"
                          >
                            Call landlord
                          </button>
                        ) : (
                          <a
                            href={`tel:${property.phone}`}
                            className="rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold transition hover:bg-blue-500"
                          >
                            Call landlord
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : properties.length > 0 ? (
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
                  🔍
                </div>

                <h2 className="mt-6 text-2xl font-bold">
                  No matching contacts
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                  Try searching with another property title, type, or location.
                </p>

                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
                >
                  Clear search
                </button>
              </div>
            ) : (
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
                  🔓
                </div>

                <h2 className="mt-6 text-2xl font-bold">
                  No contacts unlocked yet
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                  When you unlock a landlord contact, the property and phone
                  number will appear here.
                </p>

                <Link
                  href="/search"
                  className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
                >
                  Browse properties
                </Link>
              </div>
            )}

            <div className="mt-10 rounded-[1.75rem] border border-amber-500/20 bg-amber-500/10 p-6">
              <p className="font-semibold text-amber-200">
                Rental safety reminder
              </p>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Always inspect the property, verify the landlord, and confirm
                payment details before transferring rent or fees.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function StatCard({
  label,
  value,
  description,
}: {
  label: string;
  value: string;
  description: string;
}) {
  return (
    <article className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
        {label}
      </p>

      <p className="mt-3 text-3xl font-bold text-white">{value}</p>

      <p className="mt-2 text-sm text-gray-400">{description}</p>
    </article>
  );
}

function UnlockHistorySkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035]"
        >
          <div className="h-56 animate-pulse bg-white/10" />

          <div className="space-y-4 p-6">
            <div className="h-6 w-3/4 animate-pulse rounded-lg bg-white/10" />
            <div className="h-4 w-1/2 animate-pulse rounded-lg bg-white/10" />
            <div className="h-20 animate-pulse rounded-2xl bg-white/10" />
            <div className="h-14 animate-pulse rounded-xl bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

function formatDate(date: string | null): string {
  if (!date) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}