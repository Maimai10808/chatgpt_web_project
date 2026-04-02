"use client";

import Image from "next/image";
import { SendHorizontal } from "lucide-react";
import { useEffect, useRef } from "react";
import type { ChatItem } from "./useChats";

type ChatSectionProps = {
  currentChat: ChatItem | undefined;
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  loading: boolean;
  handleSend: () => Promise<void>;
};

export default function ChatSection({
  currentChat,
  input,
  setInput,
  loading,
  handleSend,
}: ChatSectionProps) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const messages = currentChat?.messages ?? [];
  const hasMessages = messages.length > 0;
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, currentChat?.id]);

  return (
    <div
      className="flex-1 h-screen  rounded-3xl border border-border bg-card text-card-foreground
     flex flex-col overflow-hidden"
    >
      <div className="flex-1 overflow-hidden px-3 pt-16 pb-2 md:px-4 md:pt-4 md:pb-4">
        <div className="h-full  p-4 md:p-6 overflow-hidden">
          {!hasMessages ? (
            <div className="h-full flex flex-col justify-center items-center text-center gap-4 md:gap-5">
              <h1
                className="text-5xl sm:text-5xl md:text-8xl lg:text-9xl font-extrabold tracking-tight
                           bg-linear-to-r from-blue-500 via-red-500 to-purple-500
                           dark:from-cyan-400 dark:via-fuchsia-400 dark:to-yellow-300
                           bg-clip-text text-transparent"
              >
                HELLO Maimai,
              </h1>

              <h2
                className="text-4xl sm:text-3xl md:text-6xl lg:text-8xl font-bold
                           bg-linear-to-r from-blue-500 via-red-500 to-purple-500
                           dark:from-cyan-400 dark:via-fuchsia-400 dark:to-yellow-300
                           bg-clip-text text-transparent"
              >
                I&apos;m Your Own Assistant
              </h2>

              <p className="mt-2 text-2xl sm:text-base md:text-2xl lg:text-4xl text-muted-foreground font-medium px-4">
                What can I help you with...?
              </p>
            </div>
          ) : (
            <div className="h-full overflow-y-auto pr-1 md:pr-2">
              <div className="flex flex-col gap-4 md:gap-6">
                {messages.map((message, index) => {
                  const isUser = message.role === "user";

                  return (
                    <div
                      key={index}
                      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`flex items-start gap-2 md:gap-3 max-w-[92%] sm:max-w-[85%] ${
                          isUser ? "flex-row-reverse" : "flex-row"
                        }`}
                      >
                        <div className="shrink-0 pt-1">
                          <Image
                            src={isUser ? "/user.png" : "/ai.png"}
                            alt={isUser ? "User avatar" : "AI avatar"}
                            width={44}
                            height={44}
                            className="h-9 w-9 md:h-11 md:w-11 rounded-full object-cover border border-border shadow-sm"
                          />
                        </div>

                        <div
                          className={`rounded-3xl px-4 py-3 md:px-5 md:py-4 text-sm sm:text-base md:text-lg leading-7 md:leading-8 whitespace-pre-wrap shadow-sm ${
                            isUser
                              ? "bg-black text-white dark:bg-white dark:text-black"
                              : "bg-background text-foreground border border-border"
                          }`}
                        >
                          {message.content}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {loading && (
                  <div className="flex justify-start">
                    <div className="flex items-start gap-2 md:gap-3 max-w-[92%] sm:max-w-[85%]">
                      <div className="shrink-0 pt-1">
                        <Image
                          src="/ai.png"
                          alt="AI avatar"
                          width={44}
                          height={44}
                          className="h-9 w-9 md:h-11 md:w-11 rounded-full object-cover border border-border shadow-sm"
                        />
                      </div>

                      <div className="rounded-3xl px-4 py-3 md:px-5 md:py-4 text-sm sm:text-base md:text-lg leading-7 md:leading-8 bg-background text-muted-foreground border border-border shadow-sm">
                        Thinking...
                      </div>
                    </div>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="shrink-0 px-3 pb-3 pt-2 md:px-4 md:pb-4 md:pt-0">
        <div className="w-full max-w-4xl mx-auto flex items-center gap-2 md:gap-3">
          <input
            type="text"
            placeholder="Ask me anything..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }
            }}
            className="flex-1 rounded-full px-5 py-3 md:px-6 md:py-4 text-base md:text-lg outline-none
                       bg-black text-white placeholder:text-gray-300
                       dark:bg-white dark:text-black dark:placeholder:text-gray-500
                       shadow-[0_0_16px_rgba(0,0,0,0.28)]
                       dark:shadow-[0_0_16px_rgba(255,255,255,0.28)]
                       transition-colors"
          />

          <button
            type="button"
            onClick={handleSend}
            disabled={loading}
            className="rounded-full p-3 md:p-4
                       bg-black text-white
                       dark:bg-white dark:text-black
                       transition-colors hover:scale-105 active:scale-95
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <SendHorizontal className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
