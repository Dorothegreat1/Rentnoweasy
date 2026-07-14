"use client";

import { FormEvent, useEffect, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";

type Profile = {
  id: string;
  full_name?: string | null;
  phone?: string | null;
  role?: string | null;
  avatar_url?: string | null;
};

export default function SettingsPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [email, setEmail] = useState("");

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSendingReset, setIsSendingReset] = useState(false);

  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");
  const [securityMessage, setSecurityMessage] = useState("");
  const [securityError, setSecurityError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      setIsLoading(true);

      try {
        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError) {
          throw userError;
        }

        if (!userData.user) {
          window.location.href = "/login?redirect=/settings";
          return;
        }

        const { data, error } = await supabase
          .from("profiles")
          .select("id, full_name, phone, role, avatar_url")
          .eq("id", userData.user.id)
          .maybeSingle();

        if (error) {
          throw error;
        }

        if (!isMounted) {
          return;
        }

        setEmail(userData.user.email || "");
        setProfile(data as Profile | null);
        setFullName(data?.full_name || "");
        setPhone(data?.phone || "");
      } catch (error) {
        console.error("Failed to load profile:", error);

        if (isMounted) {
          setProfileError("We could not load your account information.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsSavingProfile(true);
    setProfileMessage("");
    setProfileError("");

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw userError || new Error("You are not signed in.");
      }

      const { data, error } = await supabase
        .from("profiles")
        .upsert(
          {
            id: userData.user.id,
            full_name: fullName.trim(),
            phone: phone.trim(),
          },
          {
            onConflict: "id",
          },
        )
        .select("id, full_name, phone, role, avatar_url")
        .single();

      if (error) {
        throw error;
      }

      setProfile(data as Profile);
      setProfileMessage("Profile updated successfully.");
    } catch (error) {
      console.error("Failed to update profile:", error);

      setProfileError(
        error instanceof Error
          ? error.message
          : "Your profile could not be updated.",
      );
    } finally {
      setIsSavingProfile(false);
    }
  }

  async function sendPasswordReset() {
    if (!email || isSendingReset) {
      return;
    }

    setIsSendingReset(true);
    setSecurityMessage("");
    setSecurityError("");

    try {
      const redirectTo = `${window.location.origin}/reset-password`;

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo,
      });

      if (error) {
        throw error;
      }

      setSecurityMessage(
        "A password-reset link has been sent to your email.",
      );
    } catch (error) {
      console.error("Failed to send password reset:", error);

      setSecurityError(
        error instanceof Error
          ? error.message
          : "The reset email could not be sent.",
      );
    } finally {
      setIsSendingReset(false);
    }
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Failed to sign out:", error);
      return;
    }

    window.location.href = "/";
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pb-24 pt-28 text-white">
        <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-12 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Account settings
            </p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Manage your profile and security
            </h1>

            <p className="mt-4 max-w-2xl leading-8 text-gray-400">
              Update your personal details, review your account role, and manage
              your password.
            </p>
          </div>
        </section>

        <section className="mt-10 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[280px_1fr]">
            <aside className="h-fit rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 lg:sticky lg:top-28">
              <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-blue-600 text-2xl font-bold">
                {getInitials(fullName || email)}
              </div>

              <h2 className="mt-5 text-xl font-bold">
                {fullName || "RentNowEasy user"}
              </h2>

              <p className="mt-2 break-all text-sm text-gray-400">
                {email || "Email unavailable"}
              </p>

              <span className="mt-4 inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold capitalize text-blue-300">
                {profile?.role || "Account"}
              </span>

              <div className="mt-7 space-y-3 border-t border-white/10 pt-6">
                <a
                  href="#profile"
                  className="block rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold"
                >
                  Profile details
                </a>

                <a
                  href="#security"
                  className="block rounded-xl px-4 py-3 text-sm font-semibold text-gray-400 transition hover:bg-white/5 hover:text-white"
                >
                  Password & security
                </a>

                <a
                  href="#account"
                  className="block rounded-xl px-4 py-3 text-sm font-semibold text-gray-400 transition hover:bg-white/5 hover:text-white"
                >
                  Account actions
                </a>
              </div>
            </aside>

            <div className="space-y-8">
              <section
                id="profile"
                className="rounded-[2rem] border border-white/10 bg-[#090e1d] p-6 sm:p-8"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                  Profile details
                </p>

                <h2 className="mt-4 text-2xl font-bold">
                  Personal information
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  Keep your name and phone number current so other users can
                  identify and contact you appropriately.
                </p>

                {isLoading ? (
                  <div className="mt-8 space-y-5">
                    <div className="h-20 animate-pulse rounded-2xl bg-white/10" />
                    <div className="h-20 animate-pulse rounded-2xl bg-white/10" />
                    <div className="h-14 animate-pulse rounded-2xl bg-white/10" />
                  </div>
                ) : (
                  <form onSubmit={saveProfile} className="mt-8 space-y-5">
                    <SettingsField label="Full name">
                      <input
                        type="text"
                        value={fullName}
                        onChange={(event) => setFullName(event.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                      />
                    </SettingsField>

                    <SettingsField label="Phone number">
                      <input
                        type="tel"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="080..."
                        className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
                      />
                    </SettingsField>

                    <SettingsField label="Email address">
                      <input
                        type="email"
                        value={email}
                        disabled
                        className="w-full cursor-not-allowed bg-transparent text-sm text-gray-500 outline-none"
                      />
                    </SettingsField>

                    <SettingsField label="Account role">
                      <input
                        type="text"
                        value={profile?.role || ""}
                        disabled
                        className="w-full cursor-not-allowed bg-transparent text-sm capitalize text-gray-500 outline-none"
                      />
                    </SettingsField>

                    {profileMessage && (
                      <FeedbackMessage
                        type="success"
                        message={profileMessage}
                      />
                    )}

                    {profileError && (
                      <FeedbackMessage type="error" message={profileError} />
                    )}

                    <button
                      type="submit"
                      disabled={isSavingProfile}
                      className="rounded-2xl bg-blue-600 px-6 py-4 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSavingProfile
                        ? "Saving changes..."
                        : "Save profile changes"}
                    </button>
                  </form>
                )}
              </section>

              <section
                id="security"
                className="rounded-[2rem] border border-white/10 bg-[#090e1d] p-6 sm:p-8"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                  Password & security
                </p>

                <h2 className="mt-4 text-2xl font-bold">
                  Secure your account
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  Request a secure password-reset link. The link will be sent to
                  the email associated with your account.
                </p>

                <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-5">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-semibold">Change password</h3>

                      <p className="mt-2 text-sm text-gray-500">
                        Reset link will be sent to {email}.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={sendPasswordReset}
                      disabled={isSendingReset || !email}
                      className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isSendingReset
                        ? "Sending..."
                        : "Send reset link"}
                    </button>
                  </div>
                </div>

                {securityMessage && (
                  <div className="mt-5">
                    <FeedbackMessage
                      type="success"
                      message={securityMessage}
                    />
                  </div>
                )}

                {securityError && (
                  <div className="mt-5">
                    <FeedbackMessage type="error" message={securityError} />
                  </div>
                )}
              </section>

              <section
                id="account"
                className="rounded-[2rem] border border-white/10 bg-[#090e1d] p-6 sm:p-8"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                  Account actions
                </p>

                <h2 className="mt-4 text-2xl font-bold">
                  Session and account access
                </h2>

                <div className="mt-8 flex flex-col gap-5 rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-semibold">Sign out</h3>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      End your current RentNowEasy session on this device.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={signOut}
                    className="rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-200 transition hover:bg-red-500/20"
                  >
                    Sign out
                  </button>
                </div>

                <div className="mt-5 rounded-[1.5rem] border border-amber-500/20 bg-amber-500/10 p-5">
                  <h3 className="font-semibold text-amber-200">
                    Account deletion
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-gray-400">
                    Account deletion requires a secure server-side process. For
                    now, send a deletion request through the Contact page.
                  </p>

                  <a
                    href="/contact"
                    className="mt-4 inline-flex text-sm font-semibold text-amber-200 transition hover:text-amber-100"
                  >
                    Request account deletion
                  </a>
                </div>
              </section>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function SettingsField({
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

function FeedbackMessage({
  type,
  message,
}: {
  type: "success" | "error";
  message: string;
}) {
  const classes =
    type === "success"
      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-200"
      : "border-red-500/20 bg-red-500/10 text-red-200";

  return (
    <div className={`rounded-xl border px-4 py-3 text-sm ${classes}`}>
      {message}
    </div>
  );
}

function getInitials(value: string): string {
  const cleaned = value.trim();

  if (!cleaned) {
    return "U";
  }

  if (cleaned.includes("@")) {
    return cleaned.charAt(0).toUpperCase();
  }

  return cleaned
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}