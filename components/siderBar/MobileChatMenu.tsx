"use client";

import { Menu, MessageCircle, Plus, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { ChatItem } from "../chatSection/useChats";

type MobileChatMenuProps = {
  chats: ChatItem[];
  currentChatId: string;
  onSelectChat: (id: string) => void;
  onCreateNewChat: () => void;
  onDeleteChat: (id: string) => void;
};

export default function MobileChatMenu({
  chats,
  currentChatId,
  onSelectChat,
  onCreateNewChat,
  onDeleteChat,
}: MobileChatMenuProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          className="rounded-full p-3 bg-card/90 backdrop-blur border border-border shadow-md hover:bg-hover transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="w-[88vw] max-w-sm border-r border-border bg-background/95 backdrop-blur-xl text-foreground p-0"
      >
        <div className="flex h-full flex-col">
          <SheetHeader className="border-b border-border px-5 py-5 text-left">
            <div className="flex items-center justify-between gap-3">
              <div className="flex flex-col">
                <SheetTitle className="text-xl font-semibold tracking-tight">
                  Chats
                </SheetTitle>
                <p className="mt-1 text-sm text-muted-foreground">
                  Switch conversations or start a new one
                </p>
              </div>
            </div>
          </SheetHeader>

          <div className="px-4 pt-4">
            <button
              type="button"
              onClick={onCreateNewChat}
              className="w-full flex items-center justify-center gap-2 rounded-2xl px-4 py-3
                         bg-foreground text-background shadow-sm
                         hover:opacity-90 active:scale-[0.99] transition-all"
            >
              <Plus className="w-5 h-5" />
              <span className="text-sm font-medium">New Chat</span>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-4">
            <div className="flex flex-col gap-2">
              {chats.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
                  No chats yet
                </div>
              ) : (
                chats.map((chat) => {
                  const active = chat.id === currentChatId;

                  return (
                    <div
                      key={chat.id}
                      className={`group flex items-center gap-2 rounded-2xl border px-3 py-3 transition-all ${
                        active
                          ? "border-border bg-card shadow-sm"
                          : "border-transparent hover:border-border/70 hover:bg-card/70"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectChat(chat.id)}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                            active
                              ? "bg-foreground text-background"
                              : "bg-muted text-foreground"
                          }`}
                        >
                          <MessageCircle className="w-4 h-4" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p
                            className={`truncate text-sm font-medium ${
                              active ? "text-foreground" : "text-foreground/90"
                            }`}
                          >
                            {chat.title}
                          </p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {active ? "Current conversation" : "Tap to open"}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteChat(chat.id)}
                        className="shrink-0 rounded-full p-2 text-muted-foreground opacity-70 transition-all
                                   hover:bg-destructive/10 hover:text-red-500
                                   active:scale-95 group-hover:opacity-100"
                        aria-label="Delete chat"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="border-t border-border px-4 py-4">
            <div className="rounded-2xl bg-card px-4 py-3 text-xs text-muted-foreground shadow-sm">
              Your recent chats appear here.
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
