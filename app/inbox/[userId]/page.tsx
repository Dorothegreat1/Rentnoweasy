"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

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

type ParticipantProfile = {
  id: string;
  full_name?: string | null;
  name?: string | null;
  role?: string | null;
};

type PropertyRecord = {
  id: string;
  title?: string | null;
  location?: string | null;
};

export default function ConversationPage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const participantId = String(params.userId);
  const propertyId = searchParams.get("property");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const [currentUserId, setCurrentUserId] = useState("");
  const [participant, setParticipant] =
    useState<ParticipantProfile | null>(null);
  const [property, setProperty] = useState<PropertyRecord | null>(null);
  const [messages, setMessages] = useState<MessageRecord[]>([]);
  const [newMessage, setNewMessage] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [sendError, setSendError] = useState("");

  const loadConversation = useCallback(async () => {
    setIsLoading(true);
    setLoadError("");

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError) {
        throw userError;
      }

      if (!userData.user) {
        const redirectPath = `/inbox/${participantId}${
          propertyId ? `?property=${propertyId}` : ""
        }`;

        window.location.href = `/login?redirect=${encodeURIComponent(
          redirectPath,
        )}`;
        return;
      }

      const userId = userData.user.id;
      setCurrentUserId(userId);

      const messageQuery = supabase
        .from("messages")
        .select("*")
        .or(
          `and(sender_id.eq.${userId},receiver_id.eq.${participantId}),and(sender_id.eq.${participantId},receiver_id.eq.${userId})`,
        )
        .order("created_at", { ascending: true });

      if (propertyId) {
        messageQuery.eq("property_id", propertyId);
      }

      const [messageResponse, profileResponse, propertyResponse] =
        await Promise.all([
          messageQuery,

          supabase
            .from("profiles")
            .select("*")
            .eq("id", participantId)
            .maybeSingle(),

          propertyId
            ? supabase
                .from("properties")
                .select("id, title, location")
                .eq("id", propertyId)
                .maybeSingle()
            : Promise.resolve({ data: null, error: null }),
        ]);

      if (messageResponse.error) {
        throw messageResponse.error;
      }

      if (profileResponse.error) {
        console.error(
          "Participant profile could not be loaded:",
          profileResponse.error,
        );
      }

      if (propertyResponse.error) {
        console.error(
          "Property could not be loaded:",
          propertyResponse.error,
        );
      }

      setMessages((messageResponse.data || []) as MessageRecord[]);
      setParticipant(
        (profileResponse.data as ParticipantProfile | null) || null,
      );
      setProperty(
        (propertyResponse.data as PropertyRecord | null) || null,
      );

      await markIncomingMessagesAsRead(
        userId,
        participantId,
        propertyId,
      );
    } catch (error) {
      console.error("Failed to load conversation:", error);
      setLoadError("We could not load this conversation.");
    } finally {
      setIsLoading(false);
    }
  }, [participantId, propertyId]);

  useEffect(() => {
    loadConversation();
  }, [loadConversation]);

  useEffect(() => {
    if (!currentUserId) {
      return;
    }

    const channel = supabase
      .channel(
        `conversation-${currentUserId}-${participantId}-${
          propertyId || "general"
        }`,
      )
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
        },
        async (payload) => {
          const incomingMessage = payload.new as MessageRecord;

          const belongsToUsers =
            (incomingMessage.sender_id === currentUserId &&
              incomingMessage.receiver_id === participantId) ||
            (incomingMessage.sender_id === participantId &&
              incomingMessage.receiver_id === currentUserId);

          const belongsToProperty = propertyId
            ? String(incomingMessage.property_id) === propertyId
            : !incomingMessage.property_id;

          if (!belongsToUsers || !belongsToProperty) {
            return;
          }

          setMessages((current) => {
            const alreadyExists = current.some(
              (message) => message.id === incomingMessage.id,
            );

            return alreadyExists
              ? current
              : [...current, incomingMessage];
          });

          if (incomingMessage.receiver_id === currentUserId) {
            await markIncomingMessagesAsRead(
              currentUserId,
              participantId,
              propertyId,
            );
          }
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentUserId, participantId, propertyId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  const participantName = useMemo(
    () =>
      participant?.full_name ||
      participant?.name ||
      "RentNowEasy user",
    [participant],
  );

  async function handleSendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const messageText = newMessage.trim();

    if (!messageText || !currentUserId || isSending) {
      return;
    }

    setIsSending(true);
    setSendError("");

    try {
      const messagePayload = {
        sender_id: currentUserId,
        receiver_id: participantId,
        property_id: propertyId || null,
        message: messageText,
        read: false,
      };

      const { data, error } = await supabase
        .from("messages")
        .insert(messagePayload)
        .select("*")
        .single();

      if (error) {
        throw error;
      }

      setMessages((current) => {
        const alreadyExists = current.some(
          (message) => message.id === data.id,
        );

        return alreadyExists
          ? current
          : [...current, data as MessageRecord];
      });

      setNewMessage("");
    } catch (error) {
      console.error("Failed to send message:", error);

      setSendError(
        "Your message could not be sent. Please try again.",
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#050816] pb-16 pt-24 text-white">
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#080d1a] shadow-[0_30px_100px_rgba(0,0,0,0.35)]">
              <header className="flex flex-col gap-5 border-b border-white/10 bg-white/[0.035] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <div className="flex items-center gap-4">
                  <Link
                    href="/inbox"
                    aria-label="Back to inbox"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg transition hover:bg-white/10"
                  >
                    ←
                  </Link>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold">
                    {getInitials(participantName)}
                  </div>

                  <div className="min-w-0">
                    <h1 className="truncate text-lg font-bold sm:text-xl">
                      {participantName}
                    </h1>

                    <p className="mt-1 text-xs text-emerald-400">
                      {participant?.role
                        ? capitalize(participant.role)
                        : "RentNowEasy user"}
                    </p>
                  </div>
                </div>

                {propertyId && (
                  <Link
                    href={`/property/${propertyId}`}
                    className="rounded-xl border border-blue-500/20 bg-blue-500/10 px-4 py-3 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/20"
                  >
                    View property
                  </Link>
                )}
              </header>

              {property && (
                <div className="border-b border-white/10 bg-blue-500/[0.05] px-5 py-4 sm:px-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                    Property enquiry
                  </p>

                  <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-semibold text-white">
                      {property.title || "Property"}
                    </p>

                    <p className="text-sm text-gray-400">
                      {property.location || "Location unavailable"}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex min-h-[560px] flex-col">
                <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-7">
                  {isLoading ? (
                    <ConversationSkeleton />
                  ) : loadError ? (
                    <div className="flex min-h-[430px] items-center justify-center text-center">
                      <div>
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-2xl">
                          !
                        </div>

                        <h2 className="mt-6 text-2xl font-bold">
                          Conversation unavailable
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                          {loadError}
                        </p>

                        <button
                          type="button"
                          onClick={loadConversation}
                          className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
                        >
                          Try again
                        </button>
                      </div>
                    </div>
                  ) : messages.length > 0 ? (
                    <div className="space-y-5">
                      {messages.map((message, index) => {
                        const isOwnMessage =
                          message.sender_id === currentUserId;

                        const previousMessage = messages[index - 1];
                        const showDate =
                          !previousMessage ||
                          getDateKey(previousMessage.created_at) !==
                            getDateKey(message.created_at);

                        return (
                          <div key={message.id}>
                            {showDate && (
                              <div className="my-6 flex items-center gap-4">
                                <div className="h-px flex-1 bg-white/10" />

                                <span className="text-xs font-medium text-gray-500">
                                  {formatDateDivider(
                                    message.created_at,
                                  )}
                                </span>

                                <div className="h-px flex-1 bg-white/10" />
                              </div>
                            )}

                            <div
                              className={`flex ${
                                isOwnMessage
                                  ? "justify-end"
                                  : "justify-start"
                              }`}
                            >
                              <div
                                className={`max-w-[85%] rounded-[1.4rem] px-4 py-3 sm:max-w-[70%] ${
                                  isOwnMessage
                                    ? "rounded-br-md bg-blue-600 text-white"
                                    : "rounded-bl-md border border-white/10 bg-white/[0.06] text-gray-200"
                                }`}
                              >
                                <p className="whitespace-pre-wrap break-words text-sm leading-7">
                                  {getMessageText(message)}
                                </p>

                                <div
                                  className={`mt-2 flex items-center justify-end gap-2 text-[11px] ${
                                    isOwnMessage
                                      ? "text-blue-100"
                                      : "text-gray-500"
                                  }`}
                                >
                                  <span>
                                    {formatMessageTime(
                                      message.created_at,
                                    )}
                                  </span>

                                  {isOwnMessage && (
                                    <span>
                                      {message.read === true ||
                                      message.is_read === true
                                        ? "✓✓"
                                        : "✓"}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      <div ref={messagesEndRef} />
                    </div>
                  ) : (
                    <div className="flex min-h-[430px] items-center justify-center text-center">
                      <div>
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/10 text-2xl">
                          💬
                        </div>

                        <h2 className="mt-6 text-2xl font-bold">
                          Start the conversation
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                          Ask about availability, property inspection,
                          rental costs, or any details you need to know.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-white/10 bg-[#060a14] p-4 sm:p-5">
                  {sendError && (
                    <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                      {sendError}
                    </div>
                  )}

                  <form
                    onSubmit={handleSendMessage}
                    className="flex items-end gap-3"
                  >
                    <textarea
                      value={newMessage}
                      onChange={(event) =>
                        setNewMessage(event.target.value)
                      }
                      onKeyDown={(event) => {
                        if (
                          event.key === "Enter" &&
                          !event.shiftKey
                        ) {
                          event.preventDefault();
                          event.currentTarget.form?.requestSubmit();
                        }
                      }}
                      rows={1}
                      maxLength={2000}
                      placeholder="Write a message..."
                      className="max-h-40 min-h-14 flex-1 resize-none rounded-2xl border border-white/10 bg-[#0a1020] px-4 py-4 text-sm leading-6 text-white outline-none placeholder:text-gray-600 focus:border-blue-500"
                    />

                    <button
                      type="submit"
                      disabled={
                        isSending || newMessage.trim().length === 0
                      }
                      className="flex h-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 px-5 text-sm font-semibold shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isSending ? "Sending..." : "Send"}
                    </button>
                  </form>

                  <div className="mt-3 flex items-center justify-between gap-4 px-1">
                    <p className="text-xs text-gray-600">
                      Press Enter to send. Shift + Enter for a new line.
                    </p>

                    <p className="text-xs text-gray-600">
                      {newMessage.length}/2000
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-[1.5rem] border border-amber-500/20 bg-amber-500/10 p-5">
              <p className="text-sm font-semibold text-amber-200">
                Safety reminder
              </p>

              <p className="mt-2 text-sm leading-7 text-gray-400">
                Do not send payment until you have inspected the property
                and verified the landlord or authorized representative.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

async function markIncomingMessagesAsRead(
  currentUserId: string,
  participantId: string,
  propertyId: string | null,
) {
  let query = supabase
    .from("messages")
    .update({
      read: true,
    })
    .eq("sender_id", participantId)
    .eq("receiver_id", currentUserId)
    .neq("read", true);

  if (propertyId) {
    query = query.eq("property_id", propertyId);
  } else {
    query = query.is("property_id", null);
  }

  const { error } = await query;

  if (error) {
    console.error("Could not mark messages as read:", error);
  }
}

function getMessageText(message: MessageRecord): string {
  return (
    message.content ||
    message.message ||
    message.body ||
    "Message unavailable"
  );
}

function ConversationSkeleton() {
  return (
    <div className="space-y-6 py-5">
      <div className="flex justify-start">
        <div className="h-20 w-64 animate-pulse rounded-[1.4rem] bg-white/10" />
      </div>

      <div className="flex justify-end">
        <div className="h-24 w-72 animate-pulse rounded-[1.4rem] bg-white/10" />
      </div>

      <div className="flex justify-start">
        <div className="h-16 w-52 animate-pulse rounded-[1.4rem] bg-white/10" />
      </div>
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

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function getDateKey(date: string | null | undefined): string {
  if (!date) {
    return "";
  }

  return new Date(date).toDateString();
}

function formatDateDivider(date: string | null | undefined): string {
  if (!date) {
    return "";
  }

  const value = new Date(date);
  const today = new Date();

  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (value.toDateString() === today.toDateString()) {
    return "Today";
  }

  if (value.toDateString() === yesterday.toDateString()) {
    return "Yesterday";
  }

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(value);
}

function formatMessageTime(
  date: string | null | undefined,
): string {
  if (!date) {
    return "";
  }

  return new Intl.DateTimeFormat("en-NG", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(date));
}