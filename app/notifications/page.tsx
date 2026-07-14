"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";

type NotificationRecord = {
  id: string;
  user_id: string;
  title?: string | null;
  message?: string | null;
  type?: string | null;
  link?: string | null;
  read?: boolean | null;
  is_read?: boolean | null;
  created_at?: string | null;
};

type NotificationFilter = "all" | "unread";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);
  const [activeFilter, setActiveFilter] =
    useState<NotificationFilter>("all");

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadNotifications() {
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
            "/login?redirect=/notifications";
          return;
        }

        const { data, error } = await supabase
          .from("notifications")
          .select("*")
          .eq("user_id", userData.user.id)
          .order("created_at", { ascending: false });

        if (error) {
          throw error;
        }

        if (!isMounted) {
          return;
        }

        setNotifications((data || []) as NotificationRecord[]);
      } catch (error) {
        console.error("Failed to load notifications:", error);

        if (isMounted) {
          setLoadError("We could not load your notifications.");
          setNotifications([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadNotifications();

    return () => {
      isMounted = false;
    };
  }, []);

  const unreadCount = useMemo(
    () =>
      notifications.filter(
        (notification) =>
          notification.read !== true &&
          notification.is_read !== true,
      ).length,
    [notifications],
  );

  const visibleNotifications = useMemo(() => {
    if (activeFilter === "unread") {
      return notifications.filter(
        (notification) =>
          notification.read !== true &&
          notification.is_read !== true,
      );
    }

    return notifications;
  }, [activeFilter, notifications]);

  async function markAsRead(notificationId: string) {
    const notification = notifications.find(
      (item) => item.id === notificationId,
    );

    if (
      !notification ||
      notification.read === true ||
      notification.is_read === true
    ) {
      return;
    }

    setNotifications((current) =>
      current.map((item) =>
        item.id === notificationId
          ? {
              ...item,
              read: true,
              is_read: true,
            }
          : item,
      ),
    );

    const { error } = await supabase
      .from("notifications")
      .update({
        read: true,
      })
      .eq("id", notificationId);

    if (error) {
      console.error("Failed to mark notification as read:", error);

      setNotifications((current) =>
        current.map((item) =>
          item.id === notificationId
            ? {
                ...item,
                read: notification.read,
                is_read: notification.is_read,
              }
            : item,
        ),
      );
    }
  }

  async function markAllAsRead() {
    if (unreadCount === 0 || isUpdating) {
      return;
    }

    setIsUpdating(true);

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw userError || new Error("User not found");
      }

      const { error } = await supabase
        .from("notifications")
        .update({
          read: true,
        })
        .eq("user_id", userData.user.id)
        .neq("read", true);

      if (error) {
        throw error;
      }

      setNotifications((current) =>
        current.map((notification) => ({
          ...notification,
          read: true,
          is_read: true,
        })),
      );
    } catch (error) {
      console.error("Failed to mark all notifications as read:", error);
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pb-24 pt-28 text-white">
        <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-12 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-5xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Notifications
            </p>

            <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  Stay updated
                </h1>

                <p className="mt-4 max-w-2xl leading-8 text-gray-400">
                  See updates about messages, properties, subscriptions,
                  payments, and account activity.
                </p>
              </div>

              <button
                type="button"
                onClick={markAllAsRead}
                disabled={unreadCount === 0 || isUpdating}
                className="w-fit rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isUpdating
                  ? "Updating..."
                  : "Mark all as read"}
              </button>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              <StatCard
                label="Total notifications"
                value={
                  isLoading ? "..." : String(notifications.length)
                }
              />

              <StatCard
                label="Unread"
                value={isLoading ? "..." : String(unreadCount)}
              />

              <StatCard
                label="Status"
                value={isLoading ? "..." : "Up to date"}
              />
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                  activeFilter === "all"
                    ? "border-blue-500 bg-blue-600 text-white"
                    : "border-white/10 bg-white/[0.04] text-gray-400 hover:text-white"
                }`}
              >
                All
              </button>

              <button
                type="button"
                onClick={() => setActiveFilter("unread")}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                  activeFilter === "unread"
                    ? "border-blue-500 bg-blue-600 text-white"
                    : "border-white/10 bg-white/[0.04] text-gray-400 hover:text-white"
                }`}
              >
                Unread ({unreadCount})
              </button>
            </div>
          </div>
        </section>

        <section className="mt-8 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            {isLoading ? (
              <NotificationsSkeleton />
            ) : loadError ? (
              <div className="rounded-[2rem] border border-red-500/20 bg-red-500/[0.05] px-6 py-16 text-center">
                <h2 className="text-2xl font-bold">
                  Notifications could not be loaded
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
            ) : visibleNotifications.length > 0 ? (
              <div className="space-y-4">
                {visibleNotifications.map((notification) => {
                  const isUnread =
                    notification.read !== true &&
                    notification.is_read !== true;

                  const content = (
                    <article
                      className={`group flex gap-4 rounded-[1.75rem] border p-5 transition sm:p-6 ${
                        isUnread
                          ? "border-blue-500/30 bg-blue-500/[0.07]"
                          : "border-white/10 bg-white/[0.035]"
                      } hover:border-blue-500/40`}
                    >
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl ${getNotificationIconStyle(
                          notification.type,
                        )}`}
                      >
                        {getNotificationIcon(notification.type)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <div className="flex items-center gap-3">
                              <h2 className="font-bold text-white">
                                {notification.title ||
                                  getDefaultTitle(
                                    notification.type,
                                  )}
                              </h2>

                              {isUnread && (
                                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                              )}
                            </div>

                            <p className="mt-2 text-sm leading-7 text-gray-400">
                              {notification.message ||
                                "You have a new notification."}
                            </p>
                          </div>

                          <p className="shrink-0 text-xs text-gray-500">
                            {formatNotificationDate(
                              notification.created_at,
                            )}
                          </p>
                        </div>

                        {isUnread && (
                          <button
                            type="button"
                            onClick={(event) => {
                              event.preventDefault();
                              event.stopPropagation();
                              markAsRead(notification.id);
                            }}
                            className="mt-4 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
                          >
                            Mark as read
                          </button>
                        )}
                      </div>
                    </article>
                  );

                  if (notification.link) {
                    return (
                      <Link
                        key={notification.id}
                        href={notification.link}
                        onClick={() =>
                          markAsRead(notification.id)
                        }
                      >
                        {content}
                      </Link>
                    );
                  }

                  return (
                    <div key={notification.id}>{content}</div>
                  );
                })}
              </div>
            ) : notifications.length > 0 ? (
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
                  ✓
                </div>

                <h2 className="mt-6 text-2xl font-bold">
                  No unread notifications
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                  You are all caught up. New updates will appear
                  here.
                </p>

                <button
                  type="button"
                  onClick={() => setActiveFilter("all")}
                  className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
                >
                  View all notifications
                </button>
              </div>
            ) : (
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
                  🔔
                </div>

                <h2 className="mt-6 text-2xl font-bold">
                  No notifications yet
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                  Updates about properties, messages, subscriptions,
                  and payments will appear here.
                </p>

                <Link
                  href="/search"
                  className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
                >
                  Browse properties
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

function NotificationsSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3, 4].map((item) => (
        <div
          key={item}
          className="flex gap-4 rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-6"
        >
          <div className="h-12 w-12 animate-pulse rounded-2xl bg-white/10" />

          <div className="flex-1 space-y-3">
            <div className="h-5 w-52 animate-pulse rounded bg-white/10" />
            <div className="h-4 w-full animate-pulse rounded bg-white/10" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

function getNotificationIcon(type?: string | null): string {
  switch (type?.toLowerCase()) {
    case "message":
      return "💬";
    case "payment":
      return "✓";
    case "subscription":
      return "🔓";
    case "property":
      return "🏠";
    case "warning":
      return "!";
    default:
      return "🔔";
  }
}

function getNotificationIconStyle(type?: string | null): string {
  switch (type?.toLowerCase()) {
    case "payment":
      return "bg-emerald-500/15 text-emerald-300";
    case "warning":
      return "bg-amber-500/15 text-amber-300";
    case "message":
      return "bg-purple-500/15 text-purple-300";
    default:
      return "bg-blue-500/15 text-blue-300";
  }
}

function getDefaultTitle(type?: string | null): string {
  switch (type?.toLowerCase()) {
    case "message":
      return "New message";
    case "payment":
      return "Payment update";
    case "subscription":
      return "Subscription update";
    case "property":
      return "Property update";
    case "warning":
      return "Important notice";
    default:
      return "New notification";
  }
}

function formatNotificationDate(
  date?: string | null,
): string {
  if (!date) {
    return "";
  }

  const value = new Date(date);
  const now = new Date();

  if (value.toDateString() === now.toDateString()) {
    return new Intl.DateTimeFormat("en-NG", {
      hour: "numeric",
      minute: "2-digit",
    }).format(value);
  }

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(value);
}