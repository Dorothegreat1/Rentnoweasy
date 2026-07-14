import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RentNowEasy — Launching Soon",
  description:
    "Join the RentNowEasy waitlist and tell us where you want us to launch first.",
};

export default function WaitlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}