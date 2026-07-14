"use client";

import {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import Navbar from "@/components/layout/Navbar";
import { supabase } from "@/lib/supabase";

type WaitlistRole = "tenant" | "landlord";

type CommunityResponse = {
  id: string;
  name: string | null;
  location: string;
  response: string;
  response_type: "launch_request" | "feedback" | "general";
  created_at: string;
};

const benefits = [
  {
    title: "Direct landlord contact",
    description:
      "Discover homes and connect directly with landlords through one trusted platform.",
  },
  {
    title: "Only 10% agency fee",
    description:
      "RentNowEasy promotes fair and transparent agency fees across every listing.",
  },
  {
    title: "Clear rental costs",
    description:
      "Compare rent, service charges, caution fees, legal fees, and the full package.",
  },
  {
    title: "Built for Nigeria",
    description:
      "Search by state, city, area, property type, bedrooms, and yearly budget.",
  },
];

const launchCities = [
  "Warri",
  "Lagos",
  "Asaba",
  "Abuja",
  "Port Harcourt",
  "Benin City",
];

export default function WaitlistPage() {
  const [role, setRole] = useState<WaitlistRole>("tenant");

  const [waitlistCount, setWaitlistCount] = useState(0);
  const [responses, setResponses] = useState<CommunityResponse[]>([]);

  const [isJoining, setIsJoining] = useState(false);
  const [joinError, setJoinError] = useState("");
  const [joinSuccess, setJoinSuccess] = useState("");

  const [isSubmittingResponse, setIsSubmittingResponse] =
    useState(false);

  const [responseError, setResponseError] = useState("");
  const [responseSuccess, setResponseSuccess] = useState("");

  const [responseFilter, setResponseFilter] = useState<
    "all" | "launch_request" | "feedback"
  >("all");

  const loadWaitlistCount = useCallback(async () => {
    const { data, error } = await supabase.rpc("get_waitlist_count");

    if (error) {
      console.error("Could not load waitlist count:", error);
      return;
    }

    setWaitlistCount(Number(data) || 0);
  }, []);

  const loadResponses = useCallback(async () => {
    const { data, error } = await supabase
      .from("waitlist_responses")
      .select(
        `
          id,
          name,
          location,
          response,
          response_type,
          created_at
        `,
      )
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(30);

    if (error) {
      console.error("Could not load community responses:", error);
      return;
    }

    setResponses((data || []) as CommunityResponse[]);
  }, []);

  useEffect(() => {
    loadWaitlistCount();
    loadResponses();
  }, [loadWaitlistCount, loadResponses]);

  const visibleResponses = useMemo(() => {
    if (responseFilter === "all") {
      return responses;
    }

    return responses.filter(
      (response) => response.response_type === responseFilter,
    );
  }, [responseFilter, responses]);

  const locationVotes = useMemo(() => {
    const counts = new Map<string, number>();

    for (const response of responses) {
      const normalizedLocation = response.location.trim();

      if (!normalizedLocation) {
        continue;
      }

      counts.set(
        normalizedLocation,
        (counts.get(normalizedLocation) || 0) + 1,
      );
    }

    return Array.from(counts.entries())
      .map(([location, count]) => ({ location, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [responses]);

  async function handleJoinWaitlist(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setIsJoining(true);
    setJoinError("");
    setJoinSuccess("");

    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "")
      .trim()
      .toLowerCase();

    const phone = String(form.get("phone") || "").trim();
    const location = String(form.get("location") || "").trim();

    try {
      const { error } = await supabase.from("waitlist").insert({
        name: name || null,
        email,
        phone: phone || null,
        location: location || null,
        role,
      });

      if (error) {
        if (error.code === "23505") {
          throw new Error(
            "This email address is already on the RentNowEasy waitlist.",
          );
        }

        throw error;
      }

      setJoinSuccess(
        role === "landlord"
          ? "You’re on the landlord priority list."
          : "You’re officially on the RentNowEasy waitlist.",
      );

      event.currentTarget.reset();
      await loadWaitlistCount();
    } catch (error) {
      console.error("Waitlist submission failed:", error);

      setJoinError(
        error instanceof Error
          ? error.message
          : "We could not add you to the waitlist.",
      );
    } finally {
      setIsJoining(false);
    }
  }

  async function handleResponseSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setIsSubmittingResponse(true);
    setResponseError("");
    setResponseSuccess("");

    const form = new FormData(event.currentTarget);

    const name = String(form.get("responseName") || "").trim();
    const location = String(
      form.get("responseLocation") || "",
    ).trim();

    const response = String(form.get("response") || "").trim();

    const responseType = String(
      form.get("responseType") || "general",
    );

    try {
      if (location.length < 2) {
        throw new Error("Please enter your city, area, or community.");
      }

      if (response.length < 5) {
        throw new Error(
          "Please write a little more about your request or feedback.",
        );
      }

      const { error } = await supabase
        .from("waitlist_responses")
        .insert({
          name: name || null,
          location,
          response,
          response_type: responseType,
        });

      if (error) {
        throw error;
      }

      setResponseSuccess(
        "Thank you. Your response has been added to the community.",
      );

      event.currentTarget.reset();
      await loadResponses();
    } catch (error) {
      console.error("Response submission failed:", error);

      setResponseError(
        error instanceof Error
          ? error.message
          : "We could not submit your response.",
      );
    } finally {
      setIsSubmittingResponse(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#050816] pt-20 text-white">
      <section
  id="top"
  className="relative min-h-[calc(100vh-5rem)] px-4 py-20 sm:px-6 lg:px-8"
>
          <div className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-blue-600/20 blur-[140px]" />
          <div className="absolute -right-32 top-40 h-96 w-96 rounded-full bg-purple-600/15 blur-[140px]" />

          <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-200">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-400" />
                </span>

                RentNowEasy is launching soon
              </div>

              <h1 className="mt-7 max-w-4xl text-5xl font-bold leading-[1.04] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                A better way to rent homes in Nigeria is coming.
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
                Discover available homes, compare transparent rental
                costs, and connect directly with landlords without the
                usual stress.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
                  Direct landlord access
                </span>

                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
                  10% agency fee
                </span>

                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
                  Yearly rentals
                </span>
              </div>

              <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3">
                <WaitlistStat
                  value={`${waitlistCount}+`}
                  label="People waiting"
                />

                <WaitlistStat
                  value={`${responses.length}+`}
                  label="Community responses"
                />

                <WaitlistStat
                  value="Nigeria"
                  label="Built locally"
                  className="col-span-2 sm:col-span-1"
                />
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-[#090e1d]/90 p-6 shadow-[0_40px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-400">
                Join the early-access list
              </p>

              <h2 className="mt-4 text-3xl font-bold">
                Be among the first to use RentNowEasy.
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                Tell us whether you are searching for a home or listing
                a property.
              </p>

              <div className="mt-7 grid grid-cols-2 rounded-2xl border border-white/10 bg-[#050816] p-1.5">
                <button
                  type="button"
                  onClick={() => setRole("tenant")}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    role === "tenant"
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  I’m a tenant
                </button>

                <button
                  type="button"
                  onClick={() => setRole("landlord")}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    role === "landlord"
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  I’m a landlord
                </button>
              </div>

              <form
                onSubmit={handleJoinWaitlist}
                className="mt-7 space-y-4"
              >
                <FormField label="Full name">
                  <input
                    name="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                  />
                </FormField>

                <FormField label="Email address">
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                  />
                </FormField>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField label="Phone number">
                    <input
                      name="phone"
                      type="tel"
                      placeholder="080..."
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                    />
                  </FormField>

                  <FormField label="Preferred location">
                    <input
                      name="location"
                      type="text"
                      placeholder="Warri, Lekki..."
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                    />
                  </FormField>
                </div>

                {joinError && (
                  <StatusMessage type="error" message={joinError} />
                )}

                {joinSuccess && (
                  <StatusMessage
                    type="success"
                    message={joinSuccess}
                  />
                )}

                <button
                  type="submit"
                  disabled={isJoining}
                  className="w-full rounded-2xl bg-blue-600 px-6 py-4 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isJoining
                    ? "Joining..."
                    : role === "landlord"
                      ? "Join Landlord Priority List"
                      : "Join Tenant Waitlist"}
                </button>
              </form>

              <p className="mt-4 text-center text-xs leading-6 text-gray-500">
                We will only use your information for RentNowEasy
                launch updates.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#070b1a] px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                Why people are waiting
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                A clearer and more direct rental experience.
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7 transition hover:-translate-y-1 hover:border-blue-500/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-lg font-bold text-blue-300">
                    ✓
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative px-4 py-24 sm:px-6 lg:px-8">
          <div className="absolute left-1/3 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />

          <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                Shape our launch
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                Where should RentNowEasy launch first?
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-gray-400">
                Tell us your state, city, community, or neighbourhood.
                You can also tell us what excites or worries you about
                the platform.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {launchCities.map((city) => (
                  <span
                    key={city}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-gray-300"
                  >
                    {city}
                  </span>
                ))}
              </div>

              {locationVotes.length > 0 && (
                <div className="mt-10 rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6">
                  <p className="text-sm font-semibold text-white">
                    Most requested locations
                  </p>

                  <div className="mt-5 space-y-4">
                    {locationVotes.map((item, index) => (
                      <div
                        key={item.location}
                        className="flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/10 text-xs font-bold text-blue-300">
                            {index + 1}
                          </span>

                          <span className="text-sm text-gray-300">
                            {item.location}
                          </span>
                        </div>

                        <span className="text-xs text-gray-500">
                          {item.count}{" "}
                          {item.count === 1 ? "request" : "requests"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-[#090e1d] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.3)] sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-400">
                Share your answer
              </p>

              <h3 className="mt-4 text-3xl font-bold">
                Help us decide what to build and where to launch.
              </h3>

              <form
                onSubmit={handleResponseSubmit}
                className="mt-8 space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField label="Your name">
                    <input
                      name="responseName"
                      type="text"
                      placeholder="Optional"
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                    />
                  </FormField>

                  <FormField label="Location or area">
                    <input
                      name="responseLocation"
                      type="text"
                      required
                      placeholder="Effurun, Lekki, Kubwa..."
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                    />
                  </FormField>
                </div>

                <FormField label="What would you like to share?">
                  <select
                    name="responseType"
                    defaultValue="launch_request"
                    className="w-full bg-transparent text-sm text-white outline-none"
                  >
                    <option
                      value="launch_request"
                      className="bg-[#050816]"
                    >
                      Request a launch location
                    </option>

                    <option
                      value="feedback"
                      className="bg-[#050816]"
                    >
                      Share how I feel about RentNowEasy
                    </option>

                    <option
                      value="general"
                      className="bg-[#050816]"
                    >
                      General suggestion
                    </option>
                  </select>
                </FormField>

                <FormField label="Your response">
                  <textarea
                    name="response"
                    required
                    rows={6}
                    maxLength={600}
                    placeholder="Tell us where you want RentNowEasy to launch or what you think about the platform..."
                    className="w-full resize-none bg-transparent text-sm leading-7 text-white outline-none placeholder:text-gray-600"
                  />
                </FormField>

                {responseError && (
                  <StatusMessage
                    type="error"
                    message={responseError}
                  />
                )}

                {responseSuccess && (
                  <StatusMessage
                    type="success"
                    message={responseSuccess}
                  />
                )}

                <button
                  type="submit"
                  disabled={isSubmittingResponse}
                  className="w-full rounded-2xl bg-blue-600 px-6 py-4 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmittingResponse
                    ? "Submitting..."
                    : "Submit My Response"}
                </button>
              </form>
            </div>
          </div>
        </section>

        <section
  id="community"
  className="scroll-mt-24 bg-[#070b1a] px-4 py-24 sm:px-6 lg:px-8"
>
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                  Community answers
                </p>

                <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                  What future users are saying.
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                <ResponseFilterButton
                  active={responseFilter === "all"}
                  onClick={() => setResponseFilter("all")}
                >
                  All
                </ResponseFilterButton>

                <ResponseFilterButton
                  active={responseFilter === "launch_request"}
                  onClick={() =>
                    setResponseFilter("launch_request")
                  }
                >
                  Launch requests
                </ResponseFilterButton>

                <ResponseFilterButton
                  active={responseFilter === "feedback"}
                  onClick={() => setResponseFilter("feedback")}
                >
                  Feedback
                </ResponseFilterButton>
              </div>
            </div>

            {visibleResponses.length > 0 ? (
              <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {visibleResponses.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-7"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-300">
                        {formatResponseType(item.response_type)}
                      </span>

                      <span className="text-xs text-gray-500">
                        {formatDate(item.created_at)}
                      </span>
                    </div>

                    <p className="mt-6 text-base leading-8 text-gray-300">
                      “{item.response}”
                    </p>

                    <div className="mt-7 border-t border-white/10 pt-5">
                      <p className="font-semibold text-white">
                        {item.name || "Anonymous"}
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        {item.location}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-12 rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
                  💬
                </div>

                <h3 className="mt-6 text-2xl font-bold">
                  Be the first to share
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                  Tell us your location and what you expect from
                  RentNowEasy.
                </p>
              </div>
            )}
          </div>
        </section>

        <section
  id="launch-feedback"
  className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8"
>
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-blue-500/20 bg-gradient-to-r from-blue-600/20 via-[#0a1022] to-purple-600/20 p-8 text-center sm:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-300">
              Don’t miss the launch
            </p>

            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">
              Join the people waiting for a better rental platform.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-300">
              Get early access, launch updates, and priority
              notifications when RentNowEasy becomes available in your
              location.
            </p>

            <a
              href="#top"
              className="mt-8 inline-flex rounded-2xl bg-blue-600 px-7 py-4 text-sm font-semibold transition hover:bg-blue-500"
            >
              Join the Waitlist
            </a>
          </div>
        </section>
      </main>

      <PrelaunchFooter />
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

function WaitlistStat({
  value,
  label,
  className = "",
}: {
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur ${className}`}
    >
      <p className="text-2xl font-bold">{value}</p>

      <p className="mt-1 text-xs text-gray-500">{label}</p>
    </div>
  );
}

function StatusMessage({
  type,
  message,
}: {
  type: "success" | "error";
  message: string;
}) {
  return (
    <div
      className={`rounded-2xl border p-4 text-sm ${
        type === "success"
          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-200"
          : "border-red-500/20 bg-red-500/10 text-red-200"
      }`}
    >
      {message}
    </div>
  );
}

function ResponseFilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
        active
          ? "border-blue-500 bg-blue-600 text-white"
          : "border-white/10 bg-white/[0.04] text-gray-400 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

function formatResponseType(
  type: CommunityResponse["response_type"],
): string {
  switch (type) {
    case "launch_request":
      return "Launch request";
    case "feedback":
      return "Feedback";
    default:
      return "Suggestion";
  }
}

function PrelaunchFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#03050d] px-4 pb-8 pt-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <a
              href="#top"
              className="text-2xl font-bold tracking-tight text-white"
            >
              Rent<span className="text-blue-500">Now</span>Easy
            </a>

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
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
                Pre-launch
              </h3>

              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href="#top"
                    className="text-sm text-gray-400 transition hover:text-white"
                  >
                    Join the Waitlist
                  </a>
                </li>

                <li>
                  <a
                    href="#launch-feedback"
                    className="text-sm text-gray-400 transition hover:text-white"
                  >
                    Request Your Area
                  </a>
                </li>

                <li>
                  <a
                    href="#community"
                    className="text-sm text-gray-400 transition hover:text-white"
                  >
                    Community Feedback
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
                Follow us
              </h3>

              <ul className="mt-5 space-y-3">
                <li>
                  <a
                    href="https://instagram.com/rentnoweasy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 transition hover:text-white"
                  >
                    Instagram
                  </a>
                </li>

                <li>
                  <span className="text-sm text-gray-500">
                    Facebook — coming soon
                  </span>
                </li>

                <li>
                  <span className="text-sm text-gray-500">
                    X — coming soon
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

            <a href="/privacy" className="transition hover:text-white">
              Privacy
            </a>

            <a href="/terms" className="transition hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}