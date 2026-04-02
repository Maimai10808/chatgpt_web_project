"use client";

import { Menu, MessageCircle, Plus, Trash2 } from "lucide-react";
import ThemeChanger from "../button/theme-toggle";
import type { ChatItem } from "../chatSection/useChats";

type SideBarProps = {
  collapsed: boolean;
  onToggleCollapse: () => void;
  chats: ChatItem[];
  currentChatId: string;
  onSelectChat: (id: string) => void;
  onCreateNewChat: () => void;
  onDeleteChat: (id: string) => void;
};

export default function SideBar({
  collapsed,
  onToggleCollapse,
  chats,
  currentChatId,
  onSelectChat,
  onCreateNewChat,
  onDeleteChat,
}: SideBarProps) {
  return (
    <div
      className={`sidebar flex flex-col min-h-screen overflow-auto bg-background text-foreground
                  gap-4 justify-between transition-all duration-300 border-r border-border px-2 py-4 ${
                    collapsed ? "items-center" : "items-start"
                  }`}
    >
      <div className="w-full">
        {/* Menu button */}
        <div
          className={`flex items-center rounded-full hover:bg-hover transition-colors duration-200 cursor-pointer ${
            collapsed
              ? "justify-center w-12 h-12 mx-auto"
              : "gap-2 px-4 py-3 w-full"
          }`}
          onClick={onToggleCollapse}
        >
          <Menu className="w-8 h-8 shrink-0" />
          {!collapsed && <span className="text-base">Menu</span>}
        </div>

        {/* New Chat button */}
        <div
          className={`mt-2 flex items-center rounded-full hover:bg-hover transition-colors duration-200 cursor-pointer ${
            collapsed
              ? "justify-center w-12 h-12 mx-auto"
              : "gap-2 px-4 py-3 w-full"
          }`}
          onClick={onCreateNewChat}
        >
          <Plus className="w-8 h-8 shrink-0" />
          {!collapsed && <span className="text-base">New Chat</span>}
        </div>

        {/* Chat list */}
        <div className="mt-4 w-full flex flex-col gap-2">
          {chats.map((chat) => {
            const active = chat.id === currentChatId;

            return (
              <div
                key={chat.id}
                className={`flex items-center transition-all duration-200 ${
                  collapsed
                    ? "justify-center w-12 h-12 mx-auto rounded-2xl"
                    : "justify-between gap-2 px-4 py-3 rounded-2xl w-full"
                } ${active ? "bg-card border border-border" : "hover:bg-hover"}`}
              >
                <div
                  onClick={() => onSelectChat(chat.id)}
                  className={`flex items-center cursor-pointer min-w-0 ${
                    collapsed ? "justify-center" : "gap-2 flex-1"
                  }`}
                  title={collapsed ? chat.title : undefined}
                >
                  <MessageCircle className="w-6 h-6 shrink-0" />
                  {!collapsed && (
                    <span className="truncate text-base">{chat.title}</span>
                  )}
                </div>

                {!collapsed && (
                  <button
                    type="button"
                    onClick={() => onDeleteChat(chat.id)}
                    className="shrink-0 rounded-full p-1 hover:bg-hover cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className={`${collapsed ? "w-full flex justify-center" : "w-full"}`}>
        <ThemeChanger collapsed={collapsed} />
      </div>
    </div>
  );
}
