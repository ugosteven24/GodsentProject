
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  MessageCircle,
  Send,
  MoreVertical,
  Paperclip,
  Smile,
  Phone,
  Video,
  Info,
  ArrowLeft,
  Flag,
  ShieldAlert,
  CheckCheck,
  Clock,
  User,
  Store,
  X,
  Ban,
  CheckCircle2,
  Filter,
} from "lucide-react";

type Message = {
  id: number;
  sender: "buyer" | "seller";
  text: string;
  time: string;
  read: boolean;
};

type Conversation = {
  id: number;
  buyer: string;
  buyerEmail: string;
  seller: string;
  store: string;
  subject: string;
  lastMessage: string;
  lastMessageTime: string;
  unread: number;
  status: "Active" | "Reported" | "Resolved";
  messages: Message[];
};

const initialConversations: Conversation[] = [
  {
    id: 1,
    buyer: "Amara Okafor",
    buyerEmail: "amara@example.com",
    seller: "Grace Eze",
    store: "Grace Fashion House",
    subject: "Product availability",
    lastMessage: "Thank you. I will place my order now.",
    lastMessageTime: "10:45 AM",
    unread: 2,
    status: "Active",
    messages: [
      {
        id: 1,
        sender: "buyer",
        text: "Hello, is this Ankara gown still available?",
        time: "10:30 AM",
        read: true,
      },
      {
        id: 2,
        sender: "seller",
        text: "Yes, it is available in different sizes.",
        time: "10:34 AM",
        read: true,
      },
      {
        id: 3,
        sender: "buyer",
        text: "Do you have size 14?",
        time: "10:40 AM",
        read: true,
      },
      {
        id: 4,
        sender: "seller",
        text: "Yes, size 14 is available.",
        time: "10:42 AM",
        read: true,
      },
      {
        id: 5,
        sender: "buyer",
        text: "Thank you. I will place my order now.",
        time: "10:45 AM",
        read: false,
      },
    ],
  },
  {
    id: 2,
    buyer: "Chinedu Nwosu",
    buyerEmail: "chinedu@example.com",
    seller: "David Peter",
    store: "DP Electronics",
    subject: "Delivery complaint",
    lastMessage: "The seller has not responded to my complaint.",
    lastMessageTime: "09:20 AM",
    unread: 1,
    status: "Reported",
    messages: [
      {
        id: 1,
        sender: "buyer",
        text: "I ordered a Samsung phone last week.",
        time: "09:00 AM",
        read: true,
      },
      {
        id: 2,
        sender: "seller",
        text: "Thank you for your order. We are processing it.",
        time: "09:05 AM",
        read: true,
      },
      {
        id: 3,
        sender: "buyer",
        text: "I have not received my delivery.",
        time: "09:15 AM",
        read: true,
      },
      {
        id: 4,
        sender: "buyer",
        text: "The seller has not responded to my complaint.",
        time: "09:20 AM",
        read: false,
      },
    ],
  },
  {
    id: 3,
    buyer: "Ngozi Umeh",
    buyerEmail: "ngozi@example.com",
    seller: "Mary Okoro",
    store: "Mary Collections",
    subject: "Price inquiry",
    lastMessage: "That is fine. Thank you.",
    lastMessageTime: "Yesterday",
    unread: 0,
    status: "Resolved",
    messages: [
      {
        id: 1,
        sender: "buyer",
        text: "Please, what is your best price for these shoes?",
        time: "Yesterday",
        read: true,
      },
      {
        id: 2,
        sender: "seller",
        text: "The best price is ₦45,000.",
        time: "Yesterday",
        read: true,
      },
      {
        id: 3,
        sender: "buyer",
        text: "That is fine. Thank you.",
        time: "Yesterday",
        read: true,
      },
    ],
  },
  {
    id: 4,
    buyer: "Emeka Obi",
    buyerEmail: "emeka@example.com",
    seller: "Blessing Chukwu",
    store: "Blessing Beauty Store",
    subject: "Order confirmation",
    lastMessage: "Your order will be shipped tomorrow.",
    lastMessageTime: "Yesterday",
    unread: 0,
    status: "Active",
    messages: [
      {
        id: 1,
        sender: "buyer",
        text: "Have you received my order?",
        time: "Yesterday",
        read: true,
      },
      {
        id: 2,
        sender: "seller",
        text: "Yes, we have received your order.",
        time: "Yesterday",
        read: true,
      },
      {
        id: 3,
        sender: "seller",
        text: "Your order will be shipped tomorrow.",
        time: "Yesterday",
        read: true,
      },
    ],
  },
  {
    id: 5,
    buyer: "Ifeoma Daniel",
    buyerEmail: "ifeoma@example.com",
    seller: "Esther Nnamdi",
    store: "Esther Home Essentials",
    subject: "Product question",
    lastMessage: "Can you send me more pictures?",
    lastMessageTime: "Monday",
    unread: 0,
    status: "Active",
    messages: [
      {
        id: 1,
        sender: "buyer",
        text: "I like this rug.",
        time: "Monday",
        read: true,
      },
      {
        id: 2,
        sender: "buyer",
        text: "Can you send me more pictures?",
        time: "Monday",
        read: true,
      },
    ],
  },
];

const filters = ["All", "Active", "Reported", "Resolved"] as const;

type FilterType = (typeof filters)[number];

export default function AdminMessagesPage() {
  const [conversations, setConversations] =
    useState<Conversation[]>(initialConversations);

  const [selectedId, setSelectedId] = useState<number | null>(
    initialConversations[0]?.id ?? null
  );

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("All");
  const [messageInput, setMessageInput] = useState("");
  const [showInfo, setShowInfo] = useState(true);
  const [mobileChatOpen, setMobileChatOpen] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [notice, setNotice] = useState("");

  const selectedConversation =
    conversations.find((item) => item.id === selectedId) ?? null;

  const filteredConversations = useMemo(() => {
    const query = search.toLowerCase().trim();

    return conversations.filter((conversation) => {
      const matchesSearch =
        !query ||
        conversation.buyer.toLowerCase().includes(query) ||
        conversation.seller.toLowerCase().includes(query) ||
        conversation.store.toLowerCase().includes(query) ||
        conversation.subject.toLowerCase().includes(query);

      const matchesFilter =
        filter === "All" || conversation.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [conversations, search, filter]);

  const reportedCount = conversations.filter(
    (item) => item.status === "Reported"
  ).length;

  const unreadCount = conversations.reduce(
    (sum, item) => sum + item.unread,
    0
  );

  const selectConversation = (conversation: Conversation) => {
    setSelectedId(conversation.id);
    setMobileChatOpen(true);
    setShowMenu(false);

    setConversations((previous) =>
      previous.map((item) =>
        item.id === conversation.id
          ? { ...item, unread: 0 }
          : item
      )
    );
  };

  const sendMessage = () => {
    if (!messageInput.trim() || !selectedConversation) return;

    const newMessage: Message = {
      id: Date.now(),
      sender: "seller",
      text: messageInput.trim(),
      time: new Date().toLocaleTimeString("en-NG", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      read: false,
    };

    setConversations((previous) =>
      previous.map((item) =>
        item.id === selectedConversation.id
          ? {
              ...item,
              messages: [...item.messages, newMessage],
              lastMessage: newMessage.text,
              lastMessageTime: newMessage.time,
            }
          : item
      )
    );

    setMessageInput("");
  };

  const updateStatus = (status: Conversation["status"]) => {
    if (!selectedConversation) return;

    setConversations((previous) =>
      previous.map((item) =>
        item.id === selectedConversation.id
          ? { ...item, status }
          : item
      )
    );

    setShowMenu(false);
    setNotice(`Conversation marked as ${status.toLowerCase()}.`);
  };

  const selected = selectedConversation;

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Messages
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor customer support and reported conversations.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <StatPill
            icon={<MessageCircle size={15} />}
            label={`${conversations.length} conversations`}
            color="blue"
          />
          <StatPill
            icon={<ShieldAlert size={15} />}
            label={`${reportedCount} reported`}
            color="red"
          />
          <StatPill
            icon={<CheckCheck size={15} />}
            label={`${unreadCount} unread`}
            color="green"
          />
        </div>
      </div>

      {notice && (
        <div className="flex items-center justify-between rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-700">
          {notice}
          <button
            onClick={() => setNotice("")}
            className="text-blue-500 hover:text-blue-800"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Messaging interface */}
      <div className="grid h-[720px] overflow-hidden rounded-xl border border-gray-200 bg-white lg:grid-cols-[320px_minmax(0,1fr)]">
        {/* Conversation sidebar */}
        <aside
          className={`flex min-h-0 flex-col border-r border-gray-100 ${
            mobileChatOpen ? "hidden lg:flex" : "flex"
          }`}
        >
          <div className="border-b border-gray-100 p-4">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search conversations..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="mt-4 flex gap-1 overflow-x-auto pb-1">
              {filters.map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    filter === item
                      ? "bg-gray-900 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conversation) => {
              const active = selectedId === conversation.id;

              return (
                <button
                  key={conversation.id}
                  onClick={() => selectConversation(conversation)}
                  className={`w-full border-b border-gray-100 p-4 text-left transition hover:bg-gray-50 ${
                    active ? "bg-blue-50/70" : "bg-white"
                  }`}
                >
                  <div className="flex gap-3">
                    <Avatar name={conversation.buyer} />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-gray-900">
                          {conversation.buyer}
                        </p>
                        <span className="shrink-0 text-[10px] text-gray-400">
                          {conversation.lastMessageTime}
                        </span>
                      </div>

                      <p className="mt-1 truncate text-xs text-gray-500">
                        With {conversation.seller}
                      </p>

                      <p className="mt-2 truncate text-xs text-gray-600">
                        {conversation.lastMessage}
                      </p>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <ConversationBadge status={conversation.status} />

                        {conversation.unread > 0 && (
                          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-[10px] font-bold text-white">
                            {conversation.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}

            {filteredConversations.length === 0 && (
              <div className="px-5 py-12 text-center">
                <MessageCircle
                  size={25}
                  className="mx-auto text-gray-300"
                />
                <p className="mt-3 text-sm font-medium text-gray-700">
                  No conversations found
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Try another search or filter.
                </p>
              </div>
            )}
          </div>
        </aside>

        {/* Chat panel */}
        <section
          className={`relative flex min-h-0 flex-col ${
            mobileChatOpen ? "flex" : "hidden lg:flex"
          }`}
        >
          {selected ? (
            <>
              {/* Chat header */}
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <button
                    onClick={() => setMobileChatOpen(false)}
                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
                  >
                    <ArrowLeft size={18} />
                  </button>

                  <Avatar name={selected.buyer} />

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-900">
                      {selected.buyer}
                    </p>
                    <p className="truncate text-xs text-gray-500">
                      Conversation with {selected.seller}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setShowInfo(!showInfo)}
                    className={`rounded-lg p-2 transition ${
                      showInfo
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-500 hover:bg-gray-100"
                    }`}
                    title="Conversation information"
                  >
                    <Info size={18} />
                  </button>

                  <div className="relative">
                    <button
                      onClick={() => setShowMenu(!showMenu)}
                      className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                    >
                      <MoreVertical size={19} />
                    </button>

                    {showMenu && (
                      <div className="absolute right-0 top-11 z-20 w-52 rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
                        {selected.status !== "Resolved" && (
                          <button
                            onClick={() => updateStatus("Resolved")}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <CheckCircle2 size={16} />
                            Mark as resolved
                          </button>
                        )}

                        {selected.status !== "Reported" && (
                          <button
                            onClick={() => updateStatus("Reported")}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                          >
                            <Flag size={16} />
                            Mark as reported
                          </button>
                        )}

                        {selected.status !== "Active" && (
                          <button
                            onClick={() => updateStatus("Active")}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
                          >
                            <RotateCcw size={16} />
                            Reopen conversation
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Conversation subject */}
              <div className="border-b border-gray-100 bg-gray-50 px-5 py-2.5">
                <p className="text-xs text-gray-500">
                  Subject:{" "}
                  <span className="font-semibold text-gray-700">
                    {selected.subject}
                  </span>
                </p>
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-5 overflow-y-auto bg-gray-50/60 p-4 sm:p-6">
                <div className="text-center">
                  <span className="rounded-full bg-white px-3 py-1 text-[10px] text-gray-400 shadow-sm">
                    Conversation history
                  </span>
                </div>

                {selected.messages.map((message) => {
                  const isBuyer = message.sender === "buyer";

                  return (
                    <div
                      key={message.id}
                      className={`flex items-end gap-2 ${
                        isBuyer ? "justify-start" : "justify-end"
                      }`}
                    >
                      {isBuyer && (
                        <Avatar name={selected.buyer} small />
                      )}

                      <div
                        className={`max-w-[80%] sm:max-w-[70%] ${
                          isBuyer ? "items-start" : "items-end"
                        } flex flex-col`}
                      >
                        <div
                          className={`rounded-2xl px-4 py-3 text-sm shadow-sm ${
                            isBuyer
                              ? "rounded-bl-sm bg-white text-gray-800"
                              : "rounded-br-sm bg-blue-600 text-white"
                          }`}
                        >
                          {message.text}
                        </div>

                        <div className="mt-1 flex items-center gap-1 px-1 text-[10px] text-gray-400">
                          {message.time}
                          {!isBuyer && message.read && (
                            <CheckCheck size={13} className="text-blue-500" />
                          )}
                        </div>
                      </div>

                      {!isBuyer && (
                        <Avatar name={selected.seller} small />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Message composer */}
              <div className="border-t border-gray-100 bg-white p-4">
                <div className="flex items-end gap-2 rounded-xl border border-gray-200 bg-gray-50 p-2">
                  <button
                    type="button"
                    className="rounded-lg p-2 text-gray-400 hover:bg-gray-200"
                    title="Attachments are not implemented"
                  >
                    <Paperclip size={19} />
                  </button>

                  <textarea
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage();
                      }
                    }}
                    rows={1}
                    placeholder="Type a message..."
                    className="max-h-24 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-gray-700 outline-none"
                  />

                  <button
                    type="button"
                    className="rounded-lg p-2 text-gray-400 hover:bg-gray-200"
                    title="Emoji picker is not implemented"
                  >
                    <Smile size={19} />
                  </button>

                  <button
                    onClick={sendMessage}
                    disabled={!messageInput.trim()}
                    className="rounded-lg bg-blue-600 p-2.5 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                    title="Send message"
                  >
                    <Send size={17} />
                  </button>
                </div>

                <p className="mt-2 text-[10px] text-gray-400">
                  Press Enter to send. Shift + Enter for a new line.
                </p>
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
              <div className="rounded-full bg-blue-50 p-5 text-blue-500">
                <MessageCircle size={30} />
              </div>
              <h3 className="mt-4 font-semibold text-gray-900">
                Select a conversation
              </h3>
              <p className="mt-1 max-w-xs text-sm text-gray-500">
                Choose a conversation from the left to view its messages.
              </p>
            </div>
          )}
        </section>

        {/* Conversation information */}
        {selected && showInfo && (
          <aside className="hidden w-64 flex-col border-l border-gray-100 bg-white xl:flex">
            <div className="border-b border-gray-100 px-4 py-4">
              <h3 className="text-sm font-semibold text-gray-900">
                Conversation Info
              </h3>
            </div>

            <div className="space-y-5 overflow-y-auto p-4">
              <div className="text-center">
                <Avatar name={selected.buyer} large />
                <p className="mt-3 text-sm font-semibold text-gray-900">
                  {selected.buyer}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {selected.buyerEmail}
                </p>
                <div className="mt-3 flex justify-center">
                  <ConversationBadge status={selected.status} />
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <p className="mb-3 text-xs font-semibold uppercase text-gray-400">
                  Participants
                </p>

                <InfoRow
                  icon={<User size={15} />}
                  label="Buyer"
                  value={selected.buyer}
                />

                <InfoRow
                  icon={<Store size={15} />}
                  label="Seller"
                  value={selected.seller}
                />

                <InfoRow
                  icon={<Store size={15} />}
                  label="Store"
                  value={selected.store}
                />
              </div>

              <div className="border-t border-gray-100 pt-4">
                <p className="mb-3 text-xs font-semibold uppercase text-gray-400">
                  Conversation
                </p>

                <InfoRow
                  icon={<MessageCircle size={15} />}
                  label="Subject"
                  value={selected.subject}
                />

                <InfoRow
                  icon={<Clock size={15} />}
                  label="Last message"
                  value={selected.lastMessageTime}
                />

                <InfoRow
                  icon={<MessageCircle size={15} />}
                  label="Messages"
                  value={selected.messages.length.toString()}
                />
              </div>

              {selected.status === "Reported" && (
                <div className="rounded-xl border border-red-100 bg-red-50 p-3">
                  <div className="flex items-center gap-2 text-red-700">
                    <ShieldAlert size={17} />
                    <p className="text-xs font-semibold">
                      Reported conversation
                    </p>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-red-600">
                    This conversation has been flagged for moderation review.
                  </p>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>

      <p className="text-xs text-gray-400">
        Prototype only: conversations and messages are stored in local
        component state. No real users are contacted and no messages are
        persisted.
      </p>
    </div>
  );
}

function Avatar({
  name,
  small = false,
  large = false,
}: {
  name: string;
  small?: boolean;
  large?: boolean;
}) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700 ${
        large ? "h-16 w-16 text-lg" : small ? "h-8 w-8 text-[10px]" : "h-11 w-11 text-sm"
      }`}
    >
      {initials}
    </div>
  );
}

function ConversationBadge({
  status,
}: {
  status: Conversation["status"];
}) {
  const styles = {
    Active: "bg-blue-50 text-blue-700",
    Reported: "bg-red-50 text-red-700",
    Resolved: "bg-green-50 text-green-700",
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function StatPill({
  icon,
  label,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  color: "blue" | "red" | "green";
}) {
  const styles = {
    blue: "bg-blue-50 text-blue-700",
    red: "bg-red-50 text-red-700",
    green: "bg-green-50 text-green-700",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold ${styles[color]}`}
    >
      {icon}
      {label}
    </span>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="mb-3 flex items-start gap-2">
      <span className="mt-0.5 text-gray-400">{icon}</span>
      <div className="min-w-0">
        <p className="text-[10px] text-gray-400">{label}</p>
        <p className="break-words text-xs font-medium text-gray-700">
          {value}
        </p>
      </div>
    </div>
  );
}
