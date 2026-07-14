"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type UnlockContactButtonProps = {
  propertyId: string;
  landlordPhone: string;
};

export default function UnlockContactButton({
  propertyId,
  landlordPhone,
}: UnlockContactButtonProps) {
  const [phoneVisible, setPhoneVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const startPayment = async () => {
    try {
      const { data: userData } = await supabase.auth.getUser();

      if (!userData.user) {
        alert("Please login first");
        return;
      }

      const res = await fetch("/api/paystack/initialize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: userData.user.email,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Payment initialization failed");
      }

      window.location.href = data.data.authorization_url;
    } catch (error: any) {
      console.error(error);
      alert(error.message);
    }
  };

  const unlock = async () => {
    setLoading(true);

    try {
      const { data: userData } = await supabase.auth.getUser();

      if (!userData.user) {
        alert("Please login first");
        setLoading(false);
        return;
      }

      const userId = userData.user.id;

      /* -----------------------------------------
      Check if this property was already unlocked
      ----------------------------------------- */

      const { data: existingUnlock } = await supabase
        .from("contact_unlocks")
        .select("*")
        .eq("user_id", userId)
        .eq("property_id", propertyId)
        .maybeSingle();

      if (existingUnlock) {
        setPhoneVisible(true);
        setLoading(false);
        return;
      }

      /* -----------------------------------------
      Get subscription
      ----------------------------------------- */

      const { data: subscription } = await supabase
        .from("subscriptions")
        .select("unlocks_remaining")
        .eq("user_id", userId)
        .maybeSingle();

      if (!subscription || subscription.unlocks_remaining <= 0) {
        setLoading(false);
        startPayment();
        return;
      }

      /* -----------------------------------------
      Deduct one unlock
      ----------------------------------------- */

      const remaining = subscription.unlocks_remaining - 1;

      await supabase
        .from("subscriptions")
        .update({
          unlocks_remaining: remaining,
        })
        .eq("user_id", userId);

      /* -----------------------------------------
      Save unlock record
      ----------------------------------------- */

      await supabase.from("contact_unlocks").insert({
        user_id: userId,
        property_id: propertyId,
      });

      setPhoneVisible(true);
    } catch (error) {
      console.error(error);
      alert("Failed to unlock contact");
    }

    setLoading(false);
  };

  return (
    <div className="mt-6">
      {phoneVisible ? (
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-5 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
            Landlord contact
          </p>

          <a
            href={`tel:${landlordPhone}`}
            className="mt-2 block text-2xl font-bold text-white"
          >
            {landlordPhone}
          </a>

          <p className="mt-2 text-xs text-gray-400">
            Mention RentNowEasy when contacting the landlord.
          </p>
        </div>
      ) : (
        <button
          onClick={unlock}
          disabled={loading}
          className="w-full rounded-2xl bg-blue-600 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Processing..." : "Unlock Landlord Contact"}
        </button>
      )}
    </div>
  );
}