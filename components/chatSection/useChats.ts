"use client";

import { useMemo, useState } from "react";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export type ChatItem = {
  id: string;
  title: string;
  messages: ChatMessage[];
};

type UseChatsReturn = {
  chats: ChatItem[];
  currentChatId: string;
  currentChat: ChatItem | undefined;
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  loading: boolean;
  createNewChat: () => void;
  selectChat: (id: string) => void;
  deleteChat: (id: string) => void;
  handleSend: () => Promise<void>;
};

function makeId() {
  return crypto.randomUUID();
}

function makeTitleFromMessage(message: string) {
  const trimmed = message.trim();
  if (!trimmed) return "New Chat";

  const words = trimmed.split(/\s+/).slice(0, 6);
  let title = words.join(" ");

  if (trimmed.split(/\s+/).length > 6) {
    title += "...";
  }

  return title;
}

export default function useChats(): UseChatsReturn {
  const firstChatId = makeId();

  const [chats, setChats] = useState<ChatItem[]>([
    {
      id: firstChatId,
      title: "New Chat",
      messages: [],
    },
  ]);

  const [currentChatId, setCurrentChatId] = useState(firstChatId);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const currentChat = useMemo(
    () => chats.find((chat) => chat.id === currentChatId),
    [chats, currentChatId],
  );

  function createNewChat() {
    const id = makeId();
    const newChat: ChatItem = {
      id,
      title: "New Chat",
      messages: [],
    };

    setChats((prev) => [newChat, ...prev]);
    setCurrentChatId(id);
    setInput("");
  }

  function selectChat(id: string) {
    setCurrentChatId(id);
    setInput("");
  }

  function deleteChat(id: string) {
    setChats((prev) => {
      const nextChats = prev.filter((chat) => chat.id !== id);

      if (nextChats.length === 0) {
        const newId = makeId();
        const fallbackChat: ChatItem = {
          id: newId,
          title: "New Chat",
          messages: [],
        };
        setCurrentChatId(newId);
        return [fallbackChat];
      }

      if (id === currentChatId) {
        setCurrentChatId(nextChats[0].id);
      }

      return nextChats;
    });

    setInput("");
  }

  async function handleSend() {
    const message = input.trim();
    if (!message || loading || !currentChat) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: message,
    };

    const shouldUpdateTitle = currentChat.messages.length === 0;
    const nextTitle = shouldUpdateTitle
      ? makeTitleFromMessage(message)
      : currentChat.title;

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === currentChatId
          ? {
              ...chat,
              title: nextTitle,
              messages: [...chat.messages, userMessage],
            }
          : chat,
      ),
    );

    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Request failed");
      }

      const assistantMessage: ChatMessage = {
        role: "assistant",
        content: data.text || "",
      };

      setChats((prev) =>
        prev.map((chat) =>
          chat.id === currentChatId
            ? {
                ...chat,
                messages: [...chat.messages, assistantMessage],
              }
            : chat,
        ),
      );
    } catch (error) {
      console.error("Chat request failed:", error);

      const errorMessage: ChatMessage = {
        role: "assistant",
        content: "Something went wrong. Please try again.",
      };

      setChats((prev) =>
        prev.map((chat) =>
          chat.id === currentChatId
            ? {
                ...chat,
                messages: [...chat.messages, errorMessage],
              }
            : chat,
        ),
      );
    } finally {
      setLoading(false);
    }
  }

  return {
    chats,
    currentChatId,
    currentChat,
    input,
    setInput,
    loading,
    createNewChat,
    selectChat,
    deleteChat,
    handleSend,
  };
}
