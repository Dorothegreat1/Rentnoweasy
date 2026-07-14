"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";
import { getPropertyImage } from "@/lib/propertyHelpers";

type Property = {
  id: string;
  title: string;
  location: string;
  price: number;
  type: string;
  bedrooms: number;
  bathrooms: number;
  image: string;
  furnishing: "Furnished" | "Semi-furnished" | "Unfurnished";
  parking: boolean;
  water: boolean;
  security: boolean;
  prepaidMeter: boolean;
  available: boolean;
  verified: boolean;
  createdAt: string;
};

const initialFilters = {
  location: "",
  propertyType: "",
  bedrooms: "",
  minimumPrice: "",
  maximumPrice: "",
  furnishing: [] as string[],
  parking: false,
  water: false,
  security: false,
  prepaidMeter: false,
  available: false,
  verified: false,
};

export default function SearchPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    let isMounted = true;

    async function loadProperties() {
      setIsLoading(true);
      setLoadError("");

      const { data, error } = await supabase
        .from("properties")
        .select(
          `
            id,
            title,
            location,
            property_type,
            bedrooms,
            bathrooms,
            rent_amount,
            images,
            furnished,
            parking,
            status,
            created_at
          `,
        )
        .order("created_at", { ascending: false });

      if (!isMounted) {
        return;
      }

      if (error) {
        console.error("Failed to load properties:", error);
        setLoadError("We could not load properties right now.");
        setProperties([]);
        setIsLoading(false);
        return;
      }

      const formattedProperties: Property[] = (data || []).map((property) => ({
        id: String(property.id),
        title: property.title || "Untitled property",
        location: property.location || "Location unavailable",
        price: Number(property.rent_amount) || 0,
        type: property.property_type || "Property",
        bedrooms: Number(property.bedrooms) || 0,
        bathrooms: Number(property.bathrooms) || 0,
        image: getPropertyImage(property.images),

        furnishing: property.furnished ? "Furnished" : "Unfurnished",

        parking: Number(property.parking) > 0,

        water: false,
        security: false,
        prepaidMeter: false,

        available:
          !property.status ||
          property.status.toLowerCase() === "available",

        verified: true,

        createdAt: property.created_at || new Date(0).toISOString(),
      }));

      setProperties(formattedProperties);
      setIsLoading(false);
    }

    loadProperties();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProperties = useMemo(() => {
    const results = properties.filter((property) => {
      const locationMatches =
        filters.location.trim() === "" ||
        property.location
          .toLowerCase()
          .includes(filters.location.trim().toLowerCase());

      const typeMatches =
        filters.propertyType === "" ||
        property.type === filters.propertyType;

      const bedroomMatches =
        filters.bedrooms === "" ||
        (filters.bedrooms === "4"
          ? property.bedrooms >= 4
          : property.bedrooms === Number(filters.bedrooms));

      const minimumPriceMatches =
        filters.minimumPrice === "" ||
        property.price >= Number(filters.minimumPrice);

      const maximumPriceMatches =
        filters.maximumPrice === "" ||
        property.price <= Number(filters.maximumPrice);

      const furnishingMatches =
        filters.furnishing.length === 0 ||
        filters.furnishing.includes(property.furnishing);

      const parkingMatches = !filters.parking || property.parking;
      const waterMatches = !filters.water || property.water;
      const securityMatches = !filters.security || property.security;
      const meterMatches = !filters.prepaidMeter || property.prepaidMeter;
      const availabilityMatches = !filters.available || property.available;
      const verificationMatches = !filters.verified || property.verified;

      return (
        locationMatches &&
        typeMatches &&
        bedroomMatches &&
        minimumPriceMatches &&
        maximumPriceMatches &&
        furnishingMatches &&
        parkingMatches &&
        waterMatches &&
        securityMatches &&
        meterMatches &&
        availabilityMatches &&
        verificationMatches
      );
    });

    return [...results].sort((a, b) => {
      if (sortBy === "price-low") {
        return a.price - b.price;
      }

      if (sortBy === "price-high") {
        return b.price - a.price;
      }

      return (
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    });
  }, [properties, filters, sortBy]);

  function updateFilter(
    name: keyof typeof initialFilters,
    value: string | boolean | string[],
  ) {
    setFilters((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function toggleFurnishing(value: string) {
    setFilters((current) => ({
      ...current,
      furnishing: current.furnishing.includes(value)
        ? current.furnishing.filter((item) => item !== value)
        : [...current.furnishing, value],
    }));
  }

  function resetFilters() {
    setFilters(initialFilters);
    setSortBy("newest");
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pt-20 text-white">
        <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Find a property
            </p>

            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  Search homes across Nigeria
                </h1>

                <p className="mt-4 max-w-2xl leading-8 text-gray-400">
                  Filter listings by location, property type, bedrooms, and
                  yearly budget.
                </p>
              </div>

              <p className="text-sm text-gray-400">
                Showing{" "}
                <span className="font-semibold text-white">
                  {isLoading ? 0 : filteredProperties.length}
                </span>{" "}
                {filteredProperties.length === 1 ? "property" : "properties"}
              </p>
            </div>

            <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-[0_30px_100px_rgba(0,0,0,0.3)] backdrop-blur-xl">
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[1.5fr_1fr_1fr_1fr_auto]">
                <FilterField label="Location">
                  <input
                    type="text"
                    value={filters.location}
                    onChange={(event) =>
                      updateFilter("location", event.target.value)
                    }
                    placeholder="City, area or state"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                  />
                </FilterField>

                <FilterField label="Property type">
                  <select
                    value={filters.propertyType}
                    onChange={(event) =>
                      updateFilter("propertyType", event.target.value)
                    }
                    className="w-full bg-transparent text-sm text-white outline-none"
                  >
                    <option value="" className="bg-[#050816]">
                      Any type
                    </option>
                    <option value="Apartment" className="bg-[#050816]">
                      Apartment
                    </option>
                    <option value="Self Contain" className="bg-[#050816]">
                      Self contain
                    </option>
                    <option value="Duplex" className="bg-[#050816]">
                      Duplex
                    </option>
                    <option value="Bungalow" className="bg-[#050816]">
                      Bungalow
                    </option>
                  </select>
                </FilterField>

                <FilterField label="Bedrooms">
                  <select
                    value={filters.bedrooms}
                    onChange={(event) =>
                      updateFilter("bedrooms", event.target.value)
                    }
                    className="w-full bg-transparent text-sm text-white outline-none"
                  >
                    <option value="" className="bg-[#050816]">
                      Any bedrooms
                    </option>
                    <option value="1" className="bg-[#050816]">
                      1 bedroom
                    </option>
                    <option value="2" className="bg-[#050816]">
                      2 bedrooms
                    </option>
                    <option value="3" className="bg-[#050816]">
                      3 bedrooms
                    </option>
                    <option value="4" className="bg-[#050816]">
                      4+ bedrooms
                    </option>
                  </select>
                </FilterField>

                <FilterField label="Maximum budget">
                  <select
                    value={filters.maximumPrice}
                    onChange={(event) =>
                      updateFilter("maximumPrice", event.target.value)
                    }
                    className="w-full bg-transparent text-sm text-white outline-none"
                  >
                    <option value="" className="bg-[#050816]">
                      Any budget
                    </option>
                    <option value="500000" className="bg-[#050816]">
                      ₦500,000
                    </option>
                    <option value="1000000" className="bg-[#050816]">
                      ₦1,000,000
                    </option>
                    <option value="2000000" className="bg-[#050816]">
                      ₦2,000,000
                    </option>
                    <option value="5000000" className="bg-[#050816]">
                      ₦5,000,000
                    </option>
                  </select>
                </FilterField>

                <button
                  type="button"
                  className="min-h-16 rounded-2xl bg-blue-600 px-7 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[280px_1fr]">
            <aside className="h-fit rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 lg:sticky lg:top-28">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">More filters</h2>

                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-sm font-semibold text-blue-400 hover:text-blue-300"
                >
                  Reset
                </button>
              </div>

              <div className="mt-7 space-y-7">
                <FilterGroup title="Minimum price">
                  <select
                    value={filters.minimumPrice}
                    onChange={(event) =>
                      updateFilter("minimumPrice", event.target.value)
                    }
                    className="h-12 w-full rounded-xl border border-white/10 bg-[#080d1a] px-4 text-sm text-white outline-none focus:border-blue-500"
                  >
                    <option value="">Any minimum</option>
                    <option value="100000">₦100,000</option>
                    <option value="300000">₦300,000</option>
                    <option value="500000">₦500,000</option>
                    <option value="1000000">₦1,000,000</option>
                  </select>
                </FilterGroup>

                <FilterGroup title="Furnishing">
                  {["Furnished", "Semi-furnished", "Unfurnished"].map(
                    (item) => (
                      <Checkbox
                        key={item}
                        label={item}
                        checked={filters.furnishing.includes(item)}
                        onChange={() => toggleFurnishing(item)}
                      />
                    ),
                  )}
                </FilterGroup>

                <FilterGroup title="Property features">
                  <Checkbox
                    label="Parking space"
                    checked={filters.parking}
                    onChange={(checked) => updateFilter("parking", checked)}
                  />

                  <Checkbox
                    label="Water supply"
                    checked={filters.water}
                    onChange={(checked) => updateFilter("water", checked)}
                  />

                  <Checkbox
                    label="Security"
                    checked={filters.security}
                    onChange={(checked) => updateFilter("security", checked)}
                  />

                  <Checkbox
                    label="Prepaid meter"
                    checked={filters.prepaidMeter}
                    onChange={(checked) =>
                      updateFilter("prepaidMeter", checked)
                    }
                  />
                </FilterGroup>

                <FilterGroup title="Availability">
                  <Checkbox
                    label="Available now"
                    checked={filters.available}
                    onChange={(checked) => updateFilter("available", checked)}
                  />

                  <Checkbox
                    label="Verified only"
                    checked={filters.verified}
                    onChange={(checked) => updateFilter("verified", checked)}
                  />
                </FilterGroup>
              </div>
            </aside>

            <div>
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-gray-400">
                  Available rental properties
                </p>

                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="h-11 rounded-xl border border-white/10 bg-[#080d1a] px-4 text-sm text-white outline-none"
                >
                  <option value="newest">Newest first</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                </select>
              </div>

              {isLoading ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {[1, 2, 3, 4].map((item) => (
                    <div
                      key={item}
                      className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035]"
                    >
                      <div className="h-64 animate-pulse bg-white/10" />

                      <div className="space-y-4 p-6">
                        <div className="h-6 w-3/4 animate-pulse rounded-lg bg-white/10" />
                        <div className="h-4 w-1/2 animate-pulse rounded-lg bg-white/10" />

                        <div className="flex gap-3">
                          <div className="h-9 w-28 animate-pulse rounded-xl bg-white/10" />
                          <div className="h-9 w-28 animate-pulse rounded-xl bg-white/10" />
                        </div>

                        <div className="h-14 animate-pulse rounded-xl bg-white/10" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : loadError ? (
                <div className="rounded-[2rem] border border-red-500/20 bg-red-500/[0.05] px-6 py-16 text-center">
                  <h2 className="text-2xl font-bold text-white">
                    Properties could not be loaded
                  </h2>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                    {loadError}
                  </p>

                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
                  >
                    Try again
                  </button>
                </div>
              ) : filteredProperties.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {filteredProperties.map((property) => (
                    <article
                      key={property.id}
                      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
                    >
                      <div className="relative h-64 overflow-hidden">
                        <Image
                          src={property.image}
                          alt={property.title}
                          fill
                          className="object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                        {property.verified && (
                          <span className="absolute left-4 top-4 rounded-full bg-emerald-500/90 px-3 py-1.5 text-xs font-semibold text-white">
                            Verified
                          </span>
                        )}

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

                          <Link
                            href={`/property/${property.id}`}
                            className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold transition hover:bg-blue-500"
                          >
                            View property
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-16 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
                    🏠
                  </div>

                  <h2 className="mt-6 text-2xl font-bold">
                    No properties found
                  </h2>

                  <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                    Try changing your location, budget, property type, or other
                    filters.
                  </p>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function FilterField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="rounded-2xl border border-white/10 bg-[#050816]/80 px-4 py-3 transition focus-within:border-blue-500/60">
      <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.17em] text-gray-500">
        {label}
      </span>

      {children}
    </label>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold text-white">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-400">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 rounded border-white/20 bg-[#080d1a] accent-blue-600"
      />

      <span>{label}</span>
    </label>
  );
}