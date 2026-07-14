"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { supabase } from "@/lib/supabase";

type MessageRecord = {
  id: string;
  sender_id: string;
  receiver_id: string;
  property_id?: string | null;
  content?: string | null;
  message?: string | null;
  body?: string | null;
  read?: boolean | null;
  is_read?: boolean | null;
  created_at?: string | null;
};

type ProfileRecord = {
  id: string;
  full_name?: string | null;
  name?: string | null;
};

type PropertyRecord = {
  id: string;
  title?: string | null;
};

type Conversation = {
  key: string;
  participantId: string;
  participantName: string;
  propertyId: string | null;
  propertyTitle: string;
  lastMessage: string;
  lastMessageAt: string | null;
  unreadCount: number;
};

export default function InboxPage() {
  const [currentUserId, setCurrentUserId] = useState("");
  const [messages, setMessages] = useState<MessageRecord[]>([]);
  const [profiles, setProfiles] = useState<Map<string, ProfileRecord>>(
    new Map(),
  );
  const [properties, setProperties] = useState<Map<string, PropertyRecord>>(
    new Map(),
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadInbox() {
      setIsLoading(true);
      setLoadError("");

      try {
        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError) {
          throw userError;
        }

        if (!userData.user) {
          window.location.href = "/login?redirect=/inbox";
          return;
        }

        const userId = userData.user.id;

        if (!isMounted) {
          return;
        }

        setCurrentUserId(userId);

        const { data: messageData, error: messageError } = await supabase
          .from("messages")
          .select("*")
          .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
          .order("created_at", { ascending: false });

        if (messageError) {
          throw messageError;
        }

        const loadedMessages = (messageData || []) as MessageRecord[];

        const participantIds = Array.from(
          new Set(
            loadedMessages
              .map((message) =>
                message.sender_id === userId
                  ? message.receiver_id
                  : message.sender_id,
              )
              .filter(Boolean),
          ),
        );

        const propertyIds = Array.from(
          new Set(
            loadedMessages
              .map((message) => message.property_id)
              .filter((id): id is string => Boolean(id)),
          ),
        );

        const [profileResponse, propertyResponse] = await Promise.all([
          participantIds.length > 0
            ? supabase
                .from("profiles")
                .select("id, full_name, name")
                .in("id", participantIds)
            : Promise.resolve({ data: [], error: null }),

          propertyIds.length > 0
            ? supabase
                .from("properties")
                .select("id, title")
                .in("id", propertyIds)
            : Promise.resolve({ data: [], error: null }),
        ]);

        if (profileResponse.error) {
          console.error("Profiles could not be loaded:", profileResponse.error);
        }

        if (propertyResponse.error) {
          console.error(
            "Properties could not be loaded:",
            propertyResponse.error,
          );
        }

        if (!isMounted) {
          return;
        }

        setMessages(loadedMessages);

        setProfiles(
          new Map(
            ((profileResponse.data || []) as ProfileRecord[]).map((profile) => [
              String(profile.id),
              profile,
            ]),
          ),
        );

        setProperties(
          new Map(
            ((propertyResponse.data || []) as PropertyRecord[]).map(
              (property) => [String(property.id), property],
            ),
          ),
        );
      } catch (error) {
        console.error("Failed to load inbox:", error);

        if (isMounted) {
          setLoadError("We could not load your messages.");
          setMessages([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadInbox();

    return () => {
      isMounted = false;
    };
  }, []);

  const conversations = useMemo(() => {
    const conversationMap = new Map<string, Conversation>();

    for (const message of messages) {
      const participantId =
        message.sender_id === currentUserId
          ? message.receiver_id
          : message.sender_id;

      const propertyId = message.property_id
        ? String(message.property_id)
        : null;

      const key = `${participantId}-${propertyId || "general"}`;

      const profile = profiles.get(participantId);
      const property = propertyId ? properties.get(propertyId) : undefined;

      const participantName =
        profile?.full_name ||
        profile?.name ||
        "RentNowEasy user";

      const messageText =
        message.content ||
        message.message ||
        message.body ||
        "New message";

      const unread =
        message.receiver_id === currentUserId &&
        message.read !== true &&
        message.is_read !== true;

      const existing = conversationMap.get(key);

      if (!existing) {
        conversationMap.set(key, {
          key,
          participantId,
          participantName,
          propertyId,
          propertyTitle:
            property?.title || "General conversation",
          lastMessage: messageText,
          lastMessageAt: message.created_at || null,
          unreadCount: unread ? 1 : 0,
        });

        continue;
      }

      if (unread) {
        existing.unreadCount += 1;
      }
    }

    return Array.from(conversationMap.values());
  }, [messages, currentUserId, profiles, properties]);

  const filteredConversations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return conversations;
    }

    return conversations.filter(
      (conversation) =>
        conversation.participantName.toLowerCase().includes(query) ||
        conversation.propertyTitle.toLowerCase().includes(query) ||
        conversation.lastMessage.toLowerCase().includes(query),
    );
  }, [conversations, searchQuery]);

  const unreadTotal = conversations.reduce(
    (total, conversation) => total + conversation.unreadCount,
    0,
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pb-24 pt-28 text-white">
        <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute right-1/4 top-12 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Messages
            </p>

            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  Your conversations
                </h1>

                <p className="mt-4 max-w-2xl leading-8 text-gray-400">
                  Continue conversations about properties, inspections, and
                  rental enquiries.
                </p>
              </div>

              <Link
                href="/search"
                className="w-fit rounded-2xl bg-blue-600 px-6 py-3.5 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Browse properties
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              <StatCard
                label="Conversations"
                value={isLoading ? "..." : String(conversations.length)}
              />

              <StatCard
                label="Unread messages"
                value={isLoading ? "..." : String(unreadTotal)}
              />

              <StatCard
                label="Status"
                value={isLoading ? "..." : "Connected"}
              />
            </div>

            <div className="mt-10 rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-4">
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search conversations"
                className="h-12 w-full rounded-xl border border-white/10 bg-[#080d1a] px-4 text-sm text-white outline-none placeholder:text-gray-600 focus:border-blue-500"
              />
            </div>
          </div>
        </section>

        <section className="mt-8 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {isLoading ? (
              <InboxSkeleton />
            ) : loadError ? (
              <div className="rounded-[2rem] border border-red-500/20 bg-red-500/[0.05] px-6 py-16 text-center">
                <h2 className="text-2xl font-bold">
                  Messages could not be loaded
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
            ) : filteredConversations.length > 0 ? (
              <div className="space-y-4">
                {filteredConversations.map((conversation) => (
                  <Link
                    key={conversation.key}
                    href={`/inbox/${conversation.participantId}${
                      conversation.propertyId
                        ? `?property=${conversation.propertyId}`
                        : ""
                    }`}
                    className="group flex flex-col gap-5 rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-white/[0.06] sm:flex-row sm:items-center"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold">
                      {getInitials(conversation.participantName)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h2 className="font-bold text-white transition group-hover:text-blue-300">
                            {conversation.participantName}
                          </h2>

                          <p className="mt-1 text-sm font-medium text-blue-400">
                            {conversation.propertyTitle}
                          </p>
                        </div>

                        <p className="text-xs text-gray-500">
                          {formatMessageDate(conversation.lastMessageAt)}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-4">
                        <p className="truncate text-sm text-gray-400">
                          {conversation.lastMessage}
                        </p>

                        {conversation.unreadCount > 0 && (
                          <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 px-2 text-xs font-bold">
                            {conversation.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : conversations.length > 0 ? (
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] px-6 py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
                  🔍
                </div>

                <h2 className="mt-6 text-2xl font-bold">
                  No matching conversations
                </h2>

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
                  💬
                </div>

                <h2 className="mt-6 text-2xl font-bold">
                  No conversations yet
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                  Messages about properties will appear here when you begin a
                  conversation.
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

function InboxSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="flex items-center gap-5 rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-5"
        >
          <div className="h-14 w-14 animate-pulse rounded-2xl bg-white/10" />

          <div className="flex-1 space-y-3">
            <div className="h-5 w-44 animate-pulse rounded bg-white/10" />
            <div className="h-4 w-64 animate-pulse rounded bg-white/10" />
            <div className="h-4 w-full animate-pulse rounded bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

function formatMessageDate(date: string | null): string {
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
  }).format(value);
}