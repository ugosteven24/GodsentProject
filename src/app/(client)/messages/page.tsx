
"use client";

import { useMemo, useState, FormEvent } from "react";
import {
  ArrowLeft,
  Search,
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  Phone,
  Video,
  Image as ImageIcon,
  Check,
  CheckCheck,
  MessageCircle,
  Plus,
  Store,
  Circle,
  X,
} from "lucide-react";

type Message = {
  id: number;
  text: string;
  time: string;
  sender: "me" | "them";
  read?: boolean;
};

type Conversation = {
  id: number;
  name: string;
  username: string;
  avatar: string;
  online: boolean;
  verified: boolean;
  lastMessage: string;
  time: string;
  unread: number;
  product: string;
  productPrice: string;
  productImage: string;
  messages: Message[];
};

const initialConversations: Conversation[] = [
  {
    id: 1,
    name: "Jennifer Okafor",
    username: "@jennifer_fashion",
    avatar: "https://i.pravatar.cc/150?img=47",
    online: true,
    verified: true,
    lastMessage: "Is the shoe still available?",
    time: "10:42 AM",
    unread: 2,
    product: "Women's Luxury Sneakers",
    productPrice: "₦45,000",
    productImage:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300",
    messages: [
      {
        id: 1,
        text: "Hello, I saw your sneakers on Sellora.",
        time: "10:30 AM",
        sender: "them",
      },
      {
        id: 2,
        text: "Hello Jennifer! Welcome. How can I help you?",
        time: "10:32 AM",
        sender: "me",
        read: true,
      },
      {
        id: 3,
        text: "I really like this design. Do you have size 40?",
        time: "10:35 AM",
        sender: "them",
      },
      {
        id: 4,
        text: "Yes, size 40 is available.",
        time: "10:38 AM",
        sender: "me",
        read: true,
      },
      {
        id: 5,
        text: "Is the shoe still available?",
        time: "10:42 AM",
        sender: "them",
      },
    ],
  },
  {
    id: 2,
    name: "David Electronics",
    username: "@david_electronics",
    avatar: "https://i.pravatar.cc/150?img=12",
    online: true,
    verified: true,
    lastMessage: "Thank you, I will get back to you.",
    time: "9:18 AM",
    unread: 0,
    product: "Wireless Bluetooth Headphones",
    productPrice: "₦28,500",
    productImage:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300",
    messages: [
      {
        id: 1,
        text: "Good morning. Do you sell original headphones?",
        time: "9:10 AM",
        sender: "me",
        read: true,
      },
      {
        id: 2,
        text: "Yes, all our products are original.",
        time: "9:12 AM",
        sender: "them",
      },
      {
        id: 3,
        text: "Thank you, I will get back to you.",
        time: "9:18 AM",
        sender: "them",
      },
    ],
  },
  {
    id: 3,
    name: "Grace Collections",
    username: "@grace_collections",
    avatar: "https://i.pravatar.cc/150?img=44",
    online: false,
    verified: true,
    lastMessage: "We deliver to Owerri.",
    time: "Yesterday",
    unread: 0,
    product: "Women's Handbag",
    productPrice: "₦35,000",
    productImage:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300",
    messages: [
      {
        id: 1,
        text: "Do you deliver outside Lagos?",
        time: "Yesterday",
        sender: "me",
        read: true,
      },
      {
        id: 2,
        text: "Yes, we deliver to Owerri.",
        time: "Yesterday",
        sender: "them",
      },
    ],
  },
  {
    id: 4,
    name: "Michael Stores",
    username: "@michael_stores",
    avatar: "https://i.pravatar.cc/150?img=11",
    online: false,
    verified: false,
    lastMessage: "The price is negotiable.",
    time: "Yesterday",
    unread: 0,
    product: "Smart Wrist Watch",
    productPrice: "₦22,000",
    productImage:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300",
    messages: [
      {
        id: 1,
        text: "Is your watch price fixed?",
        time: "Yesterday",
        sender: "me",
        read: true,
      },
      {
        id: 2,
        text: "The price is negotiable.",
        time: "Yesterday",
        sender: "them",
      },
    ],
  },
];

export default function MessagesPage() {
  const [conversations, setConversations] = useState(
    initialConversations
  );
  const [activeId, setActiveId] = useState<number | null>(1);
  const [search, setSearch] = useState("");
  const [messageText, setMessageText] = useState("");
  const [showChat, setShowChat] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "unread">("all");

  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeId
  );

  const filteredConversations = useMemo(() => {
    return conversations.filter((conversation) => {
      const matchesSearch =
        conversation.name.toLowerCase().includes(search.toLowerCase()) ||
        conversation.username.toLowerCase().includes(search.toLowerCase());

      const matchesTab =
        activeTab === "all" || conversation.unread > 0;

      return matchesSearch && matchesTab;
    });
  }, [conversations, search, activeTab]);

  function openConversation(id: number) {
    setActiveId(id);
    setShowChat(true);

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === id
          ? { ...conversation, unread: 0 }
          : conversation
      )
    );
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const text = messageText.trim();

    if (!text || !activeConversation) return;

    const newMessage: Message = {
      id: Date.now(),
      text,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      sender: "me",
      read: false,
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === activeConversation.id
          ? {
              ...conversation,
              messages: [...conversation.messages, newMessage],
              lastMessage: text,
              time: "Now",
            }
          : conversation
      )
    );

    setMessageText("");
  }

  return (
    <div className="h-[calc(100vh-145px)] min-h-[550px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="grid h-full grid-cols-1 md:grid-cols-[330px_minmax(0,1fr)] xl:grid-cols-[350px_minmax(0,1fr)]">

        {/* CONVERSATION SIDEBAR */}
        <aside
          className={`flex h-full min-h-0 flex-col border-r border-gray-200 ${
            showChat ? "hidden md:flex" : "flex"
          }`}
        >
          <div className="border-b border-gray-100 px-5 py-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Messages
                </h1>
                <p className="mt-1 text-xs text-gray-500">
                  Your conversations with sellers and buyers
                </p>
              </div>

              <button
                className="rounded-xl bg-orange-50 p-2.5 text-orange-600 transition hover:bg-orange-100"
                title="New message"
              >
                <Plus size={20} />
              </button>
            </div>

            {/* SEARCH */}
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search conversations..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-orange-400 focus:bg-white"
              />
            </div>

            {/* TABS */}
            <div className="mt-5 flex gap-5 border-b border-gray-100">
              <button
                onClick={() => setActiveTab("all")}
                className={`relative pb-3 text-sm font-semibold ${
                  activeTab === "all"
                    ? "text-orange-600"
                    : "text-gray-500"
                }`}
              >
                All messages
                {activeTab === "all" && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-orange-500" />
                )}
              </button>

              <button
                onClick={() => setActiveTab("unread")}
                className={`relative pb-3 text-sm font-semibold ${
                  activeTab === "unread"
                    ? "text-orange-600"
                    : "text-gray-500"
                }`}
              >
                Unread
                {activeTab === "unread" && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-orange-500" />
                )}
              </button>
            </div>
          </div>

          {/* CONVERSATION LIST */}
          <div className="min-h-0 flex-1 overflow-y-auto">
            {filteredConversations.length === 0 ? (
              <div className="px-5 py-16 text-center">
                <MessageCircle
                  size={32}
                  className="mx-auto text-gray-300"
                />
                <p className="mt-3 text-sm font-semibold text-gray-700">
                  No conversations found
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Try another search.
                </p>
              </div>
            ) : (
              filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => openConversation(conversation.id)}
                  className={`flex w-full gap-3 border-b border-gray-100 px-4 py-4 text-left transition hover:bg-gray-50 ${
                    activeId === conversation.id
                      ? "bg-orange-50/70"
                      : "bg-white"
                  }`}
                >
                  <div className="relative shrink-0">
                    <img
                      src={conversation.avatar}
                      alt={conversation.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    {conversation.online && (
                      <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-1">
                        <h3 className="truncate text-sm font-semibold text-gray-900">
                          {conversation.name}
                        </h3>
                        {conversation.verified && (
                          <Check
                            size={14}
                            className="shrink-0 rounded-full bg-blue-500 p-0.5 text-white"
                          />
                        )}
                      </div>

                      <span className="shrink-0 text-[10px] text-gray-400">
                        {conversation.time}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="truncate text-xs text-gray-500">
                        {conversation.lastMessage}
                      </p>

                      {conversation.unread > 0 && (
                        <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-orange-500 px-1.5 text-[10px] font-bold text-white">
                          {conversation.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </aside>

        {/* ACTIVE CHAT */}
        <section
          className={`flex h-full min-h-0 flex-col ${
            showChat ? "flex" : "hidden md:flex"
          }`}
        >
          {activeConversation ? (
            <>
              {/* CHAT HEADER */}
              <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                  <button
                    onClick={() => setShowChat(false)}
                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 md:hidden"
                    aria-label="Back to conversations"
                  >
                    <ArrowLeft size={20} />
                  </button>

                  <div className="relative shrink-0">
                    <img
                      src={activeConversation.avatar}
                      alt={activeConversation.name}
                      className="h-11 w-11 rounded-full object-cover"
                    />
                    {activeConversation.online && (
                      <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <h2 className="truncate text-sm font-bold text-gray-900">
                        {activeConversation.name}
                      </h2>
                      {activeConversation.verified && (
                        <Check
                          size={14}
                          className="rounded-full bg-blue-500 p-0.5 text-white"
                        />
                      )}
                    </div>

                    <p className="mt-0.5 text-xs text-gray-500">
                      {activeConversation.online
                        ? "Online now"
                        : activeConversation.username}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1 sm:gap-3">
                  <button
                    className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-orange-600"
                    title="Call seller"
                  >
                    <Phone size={19} />
                  </button>

                  <button
                    className="hidden rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-orange-600 sm:block"
                    title="Video call"
                  >
                    <Video size={20} />
                  </button>

                  <button
                    className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100"
                    title="More options"
                  >
                    <MoreVertical size={20} />
                  </button>
                </div>
              </div>

              {/* PRODUCT CONTEXT */}
              <div className="border-b border-gray-100 bg-gray-50/70 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3">
                  <img
                    src={activeConversation.productImage}
                    alt={activeConversation.product}
                    className="h-12 w-12 rounded-lg object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                      Product enquiry
                    </p>
                    <h3 className="truncate text-xs font-semibold text-gray-800">
                      {activeConversation.product}
                    </h3>
                    <p className="mt-0.5 text-sm font-bold text-orange-600">
                      {activeConversation.productPrice}
                    </p>
                  </div>

                  <button className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-600 transition hover:border-orange-300 hover:text-orange-600">
                    View product
                  </button>
                </div>
              </div>

              {/* MESSAGES */}
              <div className="min-h-0 flex-1 space-y-5 overflow-y-auto bg-[#fafafa] px-4 py-6 sm:px-6">
                <div className="flex justify-center">
                  <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-gray-400 shadow-sm">
                    Today
                  </span>
                </div>

                {activeConversation.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === "me"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[82%] sm:max-w-[70%] ${
                        message.sender === "me"
                          ? "items-end"
                          : "items-start"
                      } flex flex-col`}
                    >
                      <div
                        className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          message.sender === "me"
                            ? "rounded-br-sm bg-orange-500 text-white"
                            : "rounded-bl-sm border border-gray-100 bg-white text-gray-800 shadow-sm"
                        }`}
                      >
                        {message.text}
                      </div>

                      <div className="mt-1 flex items-center gap-1 px-1">
                        <span className="text-[10px] text-gray-400">
                          {message.time}
                        </span>

                        {message.sender === "me" && (
                          message.read ? (
                            <CheckCheck
                              size={13}
                              className="text-blue-500"
                            />
                          ) : (
                            <Check size={13} className="text-gray-400" />
                          )
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* MESSAGE COMPOSER */}
              <div className="border-t border-gray-200 bg-white p-3 sm:p-4">
                <form
                  onSubmit={sendMessage}
                  className="flex items-end gap-2"
                >
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      className="hidden rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-orange-600 sm:block"
                      title="Attach file"
                    >
                      <Paperclip size={20} />
                    </button>

                    <button
                      type="button"
                      className="hidden rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-orange-600 sm:block"
                      title="Send image"
                    >
                      <ImageIcon size={20} />
                    </button>
                  </div>

                  <div className="flex flex-1 items-center rounded-xl border border-gray-200 bg-gray-50 px-3 py-1 transition focus-within:border-orange-400 focus-within:bg-white">
                    <input
                      value={messageText}
                      onChange={(event) =>
                        setMessageText(event.target.value)
                      }
                      placeholder="Write a message..."
                      className="min-w-0 flex-1 bg-transparent py-2.5 text-sm outline-none"
                    />

                    <button
                      type="button"
                      className="ml-2 text-gray-400 hover:text-orange-600"
                      title="Emoji"
                    >
                      <Smile size={20} />
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={!messageText.trim()}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-gray-300"
                    title="Send message"
                  >
                    <Send size={18} />
                  </button>
                </form>

                <p className="mt-2 hidden text-center text-[10px] text-gray-400 sm:block">
                  Keep your conversations respectful and safe on Sellora.
                </p>
              </div>
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <MessageCircle size={36} />
              </div>
              <h2 className="mt-5 text-lg font-bold text-gray-900">
                Your messages
              </h2>
              <p className="mt-2 max-w-xs text-sm text-gray-500">
                Select a conversation to start chatting with a buyer or seller.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
