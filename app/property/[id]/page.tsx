"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";
import UnlockContactButton from "@/components/UnlockContactButton";

type PropertyRecord = {
  id: string;
  title?: string | null;
  description?: string | null;
  location?: string | null;
  property_type?: string | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  toilets?: number | null;
  furnished?: boolean | null;
  parking?: number | null;
  rent_amount?: number | string | null;
  price?: number | string | null;
  service_charge?: number | string | null;
  caution_fee?: number | string | null;
  legal_fee?: number | string | null;
  agent_fee?: number | string | null;
  payment_frequency?: string | null;
  images?: unknown;
  landlord_name?: string | null;
  landlord_phone?: string | null;
  status?: string | null;
  created_at?: string | null;
};

export default function PropertyDetailsPage() {
  const params = useParams();
  const propertyId = String(params.id);

  const [property, setProperty] = useState<PropertyRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function loadProperty() {
      setIsLoading(true);
      setLoadError("");

      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("id", propertyId)
        .single();

      if (!isMounted) {
        return;
      }

      if (error || !data) {
        console.error("Failed to load property:", error);
        setLoadError("This property could not be found.");
        setProperty(null);
        setIsLoading(false);
        return;
      }

      setProperty(data);
      setIsLoading(false);
    }

    loadProperty();

    return () => {
      isMounted = false;
    };
  }, [propertyId]);

  const images = useMemo(
    () => normalizeImages(property?.images),
    [property?.images],
  );

  if (isLoading) {
    return (
      <>
        <Navbar />

        <main className="min-h-screen bg-[#050816] px-4 pb-24 pt-32 text-white sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="h-8 w-40 animate-pulse rounded-lg bg-white/10" />

            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
              <div>
                <div className="h-[480px] animate-pulse rounded-[2rem] bg-white/10" />

                <div className="mt-5 grid grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((item) => (
                    <div
                      key={item}
                      className="h-24 animate-pulse rounded-2xl bg-white/10"
                    />
                  ))}
                </div>

                <div className="mt-10 space-y-4">
                  <div className="h-10 w-3/4 animate-pulse rounded-lg bg-white/10" />
                  <div className="h-5 w-1/2 animate-pulse rounded-lg bg-white/10" />
                  <div className="h-28 animate-pulse rounded-2xl bg-white/10" />
                </div>
              </div>

              <div className="h-[520px] animate-pulse rounded-[2rem] bg-white/10" />
            </div>
          </div>
        </main>
      </>
    );
  }

  if (loadError || !property) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-screen items-center justify-center bg-[#050816] px-4 pt-20 text-white">
          <div className="max-w-lg rounded-[2rem] border border-white/10 bg-white/[0.04] px-8 py-14 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-3xl">
              🏠
            </div>

            <h1 className="mt-6 text-3xl font-bold">
              Property not found
            </h1>

            <p className="mt-4 leading-7 text-gray-400">
              {loadError}
            </p>

            <Link
              href="/search"
              className="mt-7 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
            >
              Browse properties
            </Link>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  const rent = toNumber(property.rent_amount ?? property.price);
  const serviceCharge = toNumber(property.service_charge);
  const cautionFee = toNumber(property.caution_fee);
  const legalFee = toNumber(property.legal_fee);

  const agentFee =
    property.agent_fee !== null && property.agent_fee !== undefined
      ? toNumber(property.agent_fee)
      : rent * 0.1;

  const totalPackage =
    rent + serviceCharge + cautionFee + legalFee + agentFee;

  const features = [
    {
      label: "Bedrooms",
      value: `${toNumber(property.bedrooms)} bedroom${
        toNumber(property.bedrooms) === 1 ? "" : "s"
      }`,
    },
    {
      label: "Bathrooms",
      value: `${toNumber(property.bathrooms)} bathroom${
        toNumber(property.bathrooms) === 1 ? "" : "s"
      }`,
    },
    {
      label: "Toilets",
      value: `${toNumber(property.toilets)} toilet${
        toNumber(property.toilets) === 1 ? "" : "s"
      }`,
    },
    {
      label: "Parking",
      value:
        toNumber(property.parking) > 0
          ? `${toNumber(property.parking)} space${
              toNumber(property.parking) === 1 ? "" : "s"
            }`
          : "Not specified",
    },
    {
      label: "Furnishing",
      value: property.furnished ? "Furnished" : "Unfurnished",
    },
    {
      label: "Payment",
      value: property.payment_frequency || "Yearly",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pb-24 pt-28 text-white">
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Link
              href="/search"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 transition hover:text-white"
            >
              <span>←</span>
              Back to search
            </Link>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_390px]">
              <div>
                <div className="relative h-[360px] overflow-hidden rounded-[2rem] border border-white/10 sm:h-[480px]">
                  <Image
                    src={images[selectedImage]}
                    alt={property.title || "Rental property"}
                    fill
                    priority
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                  <div className="absolute left-5 top-5 flex flex-wrap gap-3">
                    <span className="rounded-full bg-emerald-500/90 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
                      Verified listing
                    </span>

                    <span className="rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-semibold backdrop-blur">
                      {property.status || "Available"}
                    </span>
                  </div>

                  <span className="absolute bottom-5 right-5 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-xs font-semibold backdrop-blur">
                    {selectedImage + 1} / {images.length}
                  </span>
                </div>

                {images.length > 1 && (
                  <div className="mt-5 grid grid-cols-4 gap-3 sm:grid-cols-5">
                    {images.slice(0, 5).map((image, index) => (
                      <button
                        key={`${image}-${index}`}
                        type="button"
                        onClick={() => setSelectedImage(index)}
                        className={`relative h-20 overflow-hidden rounded-2xl border transition sm:h-24 ${
                          selectedImage === index
                            ? "border-blue-500"
                            : "border-white/10 hover:border-white/30"
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`Property image ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-10">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-300">
                          {property.property_type || "Property"}
                        </span>

                        <span className="text-sm text-gray-500">
                          Listed{" "}
                          {property.created_at
                            ? formatDate(property.created_at)
                            : "recently"}
                        </span>
                      </div>

                      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                        {property.title || "Untitled property"}
                      </h1>

                      <p className="mt-4 text-lg text-gray-400">
                        {property.location || "Location unavailable"}
                      </p>
                    </div>

                    <button
                      type="button"
                      aria-label="Save property"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-xl transition hover:border-blue-500/40 hover:bg-blue-500/10"
                    >
                      ♡
                    </button>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {features.map((feature) => (
                      <div
                        key={feature.label}
                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                      >
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                          {feature.label}
                        </p>

                        <p className="mt-2 font-semibold text-white">
                          {feature.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <section className="mt-10 rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 sm:p-8">
                    <h2 className="text-2xl font-bold">
                      About this property
                    </h2>

                    <p className="mt-5 whitespace-pre-line leading-8 text-gray-400">
                      {property.description ||
                        "The landlord has not added a detailed description yet."}
                    </p>
                  </section>

                  <section className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 sm:p-8">
                    <h2 className="text-2xl font-bold">
                      Property location
                    </h2>

                    <div className="mt-5 flex min-h-56 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-blue-500/10 via-[#080d1a] to-purple-500/10 px-6 text-center">
                      <div>
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
                          📍
                        </div>

                        <p className="mt-4 font-semibold">
                          {property.location || "Location unavailable"}
                        </p>

                        <p className="mt-2 text-sm text-gray-500">
                          Exact directions should be confirmed with the landlord
                          before inspection.
                        </p>
                      </div>
                    </div>
                  </section>
                </div>
              </div>

              <aside className="h-fit lg:sticky lg:top-28">
                <div className="rounded-[2rem] border border-white/10 bg-[#090e1d] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.35)] sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                    Annual rent
                  </p>

                  <p className="mt-2 text-4xl font-bold">
                    ₦{rent.toLocaleString()}
                  </p>

                  <p className="mt-2 text-sm text-gray-400">
                    {property.payment_frequency || "Yearly payment"}
                  </p>

                  <div className="mt-7 space-y-4 border-t border-white/10 pt-6">
                    <PriceRow label="Rent" amount={rent} />
                    <PriceRow
                      label="Agency fee (10%)"
                      amount={agentFee}
                      highlight
                    />

                    {serviceCharge > 0 && (
                      <PriceRow
                        label="Service charge"
                        amount={serviceCharge}
                      />
                    )}

                    {cautionFee > 0 && (
                      <PriceRow label="Caution fee" amount={cautionFee} />
                    )}

                    {legalFee > 0 && (
                      <PriceRow label="Legal fee" amount={legalFee} />
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-6">
                    <span className="font-semibold text-gray-300">
                      Total package
                    </span>

                    <span className="text-2xl font-bold">
                      ₦{totalPackage.toLocaleString()}
                    </span>
                  </div>

                  <div className="mt-7 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4">
                    <p className="text-sm font-semibold text-blue-200">
                      Agency fee is 10% of rent.
                    </p>

                    <p className="mt-2 text-xs leading-6 text-gray-400">
                      Do not pay more than the amount displayed here.
                    </p>
                  </div>

                  <div className="mt-6">
  <UnlockContactButton
    propertyId={property.id}
    landlordPhone={property.landlord_phone || ""}
  />
</div>

                  <button
                    type="button"
                    className="mt-3 w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold transition hover:bg-white/10"
                  >
                    Send a message
                  </button>

                  <p className="mt-4 text-center text-xs leading-5 text-gray-500">
                    Always inspect a property before making payment.
                  </p>
                </div>

                <div className="mt-6 rounded-[2rem] border border-white/10 bg-white/[0.035] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
                    Listed by
                  </p>

                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold">
                      {getInitials(property.landlord_name)}
                    </div>

                    <div>
                      <p className="font-semibold">
                        {property.landlord_name || "Property landlord"}
                      </p>

                      <p className="mt-1 text-xs text-emerald-400">
                        Verified landlord
                      </p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function PriceRow({
  label,
  amount,
  highlight = false,
}: {
  label: string;
  amount: number;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className={highlight ? "text-blue-300" : "text-gray-400"}>
        {label}
      </span>

      <span className={highlight ? "font-semibold text-blue-300" : "text-white"}>
        ₦{amount.toLocaleString()}
      </span>
    </div>
  );
}

function normalizeImages(images: unknown): string[] {
  const fallback = "/images/property-placeholder.jpg";

  if (Array.isArray(images)) {
    const validImages = images.filter(
      (image): image is string =>
        typeof image === "string" && image.trim().length > 0,
    );

    return validImages.length > 0 ? validImages : [fallback];
  }

  if (typeof images === "string") {
    const value = images.trim();

    if (!value) {
      return [fallback];
    }

    try {
      const parsed = JSON.parse(value);

      if (Array.isArray(parsed)) {
        const validImages = parsed.filter(
          (image): image is string =>
            typeof image === "string" && image.trim().length > 0,
        );

        return validImages.length > 0 ? validImages : [fallback];
      }
    } catch {
      return [value];
    }
  }

  return [fallback];
}

function toNumber(value: unknown): number {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

function getInitials(name?: string | null): string {
  if (!name) {
    return "L";
  }

  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}