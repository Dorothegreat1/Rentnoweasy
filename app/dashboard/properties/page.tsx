"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";
import { getPropertyImage } from "@/lib/propertyHelpers";

type PropertyRecord = {
  id: string;
  user_id: string;
  title?: string | null;
  location?: string | null;
  property_type?: string | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  rent_amount?: number | string | null;
  price?: number | string | null;
  images?: unknown;
  status?: string | null;
  created_at?: string | null;
};

type Property = {
  id: string;
  title: string;
  location: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  price: number;
  image: string;
  status: "available" | "rented";
  createdAt: string | null;
};

type StatusFilter = "all" | "available" | "rented";

export default function LandlordPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("all");

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [updatingPropertyId, setUpdatingPropertyId] =
    useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadProperties() {
      setIsLoading(true);
      setLoadError("");

      try {
        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError) {
          throw userError;
        }

        if (!userData.user) {
          window.location.href =
            "/login?redirect=/dashboard/properties";
          return;
        }

        const { data, error } = await supabase
          .from("properties")
          .select("*")
          .eq("user_id", userData.user.id)
          .order("created_at", { ascending: false });

        if (error) {
          throw error;
        }

        if (!isMounted) {
          return;
        }

        const formattedProperties: Property[] = (
          (data || []) as PropertyRecord[]
        ).map((property) => ({
          id: String(property.id),
          title: property.title || "Untitled property",
          location: property.location || "Location unavailable",
          type: property.property_type || "Property",
          bedrooms: Number(property.bedrooms) || 0,
          bathrooms: Number(property.bathrooms) || 0,
          price: Number(
            property.rent_amount ?? property.price ?? 0,
          ),
          image: getPropertyImage(property.images),
          status:
            property.status?.toLowerCase() === "rented"
              ? "rented"
              : "available",
          createdAt: property.created_at || null,
        }));

        setProperties(formattedProperties);
      } catch (error) {
        console.error("Failed to load landlord properties:", error);

        if (isMounted) {
          setLoadError("We could not load your properties.");
          setProperties([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProperties();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProperties = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return properties.filter((property) => {
      const matchesSearch =
        !query ||
        property.title.toLowerCase().includes(query) ||
        property.location.toLowerCase().includes(query) ||
        property.type.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" ||
        property.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [properties, searchQuery, statusFilter]);

  const availableCount = properties.filter(
    (property) => property.status === "available",
  ).length;

  const rentedCount = properties.filter(
    (property) => property.status === "rented",
  ).length;

  async function toggleStatus(property: Property) {
    if (updatingPropertyId) {
      return;
    }

    const nextStatus =
      property.status === "available" ? "rented" : "available";

    setUpdatingPropertyId(property.id);

    const previousProperties = properties;

    setProperties((current) =>
      current.map((item) =>
        item.id === property.id
          ? {
              ...item,
              status: nextStatus,
            }
          : item,
      ),
    );

    const { error } = await supabase
      .from("properties")
      .update({
        status: nextStatus,
      })
      .eq("id", property.id);

    if (error) {
      console.error("Failed to update property status:", error);
      setProperties(previousProperties);
      alert("Property status could not be updated.");
    }

    setUpdatingPropertyId(null);
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pb-24 pt-28 text-white">
        <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-12 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Landlord dashboard
            </p>

            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  My properties
                </h1>

                <p className="mt-4 max-w-2xl leading-8 text-gray-400">
                  Manage your listings, update availability, and open
                  each property’s public page.
                </p>
              </div>

              <Link
                href="/add-listing"
                className="w-fit rounded-2xl bg-blue-600 px-6 py-3.5 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Add new property
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              <StatCard
                label="Total properties"
                value={isLoading ? "..." : String(properties.length)}
              />

              <StatCard
                label="Available"
                value={isLoading ? "..." : String(availableCount)}
              />

              <StatCard
                label="Rented"
                value={isLoading ? "..." : String(rentedCount)}
              />
            </div>

            <div className="mt-10 flex flex-col gap-4 rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-4 lg:flex-row lg:items-center lg:justify-between">
              <input
                type="search"
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                placeholder="Search title, location or property type"
                className="h-12 w-full rounded-xl border border-white/10 bg-[#080d1a] px-4 text-sm text-white outline-none placeholder:text-gray-600 focus:border-blue-500 lg:max-w-md"
              />

              <div className="flex flex-wrap gap-3">
                {(["all", "available", "rented"] as StatusFilter[]).map(
                  (filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setStatusFilter(filter)}
                      className={`rounded-full border px-4 py-2.5 text-sm font-semibold capitalize transition ${
                        statusFilter === filter
                          ? "border-blue-500 bg-blue-600 text-white"
                          : "border-white/10 bg-white/[0.04] text-gray-400 hover:text-white"
                      }`}
                    >
                      {filter}
                    </button>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {isLoading ? (
              <PropertySkeleton />
            ) : loadError ? (
              <div className="rounded-[2rem] border border-red-500/20 bg-red-500/[0.05] px-6 py-16 text-center">
                <h2 className="text-2xl font-bold">
                  Properties could not be loaded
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
                    key={property.id}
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

                      <span
                        className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-semibold text-white ${
                          property.status === "available"
                            ? "bg-emerald-500/90"
                            : "bg-slate-700/90"
                        }`}
                      >
                        {property.status === "available"
                          ? "Available"
                          : "Rented"}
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

                      <div className="mt-5 flex flex-wrap gap-3 text-xs text-gray-300">
                        <span className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                          {property.bedrooms} bedrooms
                        </span>

                        <span className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                          {property.bathrooms} bathrooms
                        </span>
                      </div>

                      <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-5">
                        <div>
                          <p className="text-xs uppercase tracking-[0.16em] text-gray-500">
                            Annual rent
                          </p>

                          <p className="mt-1 text-2xl font-bold">
                            ₦{property.price.toLocaleString()}
                          </p>
                        </div>

                        <p className="text-right text-xs leading-5 text-gray-500">
                          Listed
                          <br />
                          {formatDate(property.createdAt)}
                        </p>
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-3">
                        <Link
                          href={`/property/${property.id}`}
                          className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center text-sm font-semibold transition hover:bg-white/10"
                        >
                          View listing
                        </Link>

                        <Link
                          href={`/edit-property/${property.id}`}
                          className="rounded-xl border border-blue-500/20 bg-blue-500/10 px-4 py-3 text-center text-sm font-semibold text-blue-300 transition hover:bg-blue-500/20"
                        >
                          Edit property
                        </Link>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleStatus(property)}
                        disabled={updatingPropertyId === property.id}
                        className={`mt-3 w-full rounded-xl px-4 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                          property.status === "available"
                            ? "border border-slate-500/20 bg-slate-500/10 text-slate-200 hover:bg-slate-500/20"
                            : "border border-emerald-500/20 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20"
                        }`}
                      >
                        {updatingPropertyId === property.id
                          ? "Updating..."
                          : property.status === "available"
                            ? "Mark as rented"
                            : "Mark as available"}
                      </button>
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
                  No matching properties
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                  Try changing your search or status filter.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setStatusFilter("all");
                  }}
                  className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
                  🏠
                </div>

                <h2 className="mt-6 text-2xl font-bold">
                  You have no properties yet
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                  Add your first property to start reaching tenants.
                </p>

                <Link
                  href="/add-listing"
                  className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
                >
                  Add your first property
                </Link>
              </div>
            )}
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
}: {
  label: string;
  value: string;
}) {
  return (
    <article className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
        {label}
      </p>

      <p className="mt-3 text-3xl font-bold">{value}</p>
    </article>
  );
}

function PropertySkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035]"
        >
          <div className="h-56 animate-pulse bg-white/10" />

          <div className="space-y-4 p-6">
            <div className="h-6 w-3/4 animate-pulse rounded bg-white/10" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-white/10" />
            <div className="h-10 animate-pulse rounded-xl bg-white/10" />
            <div className="h-24 animate-pulse rounded-xl bg-white/10" />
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