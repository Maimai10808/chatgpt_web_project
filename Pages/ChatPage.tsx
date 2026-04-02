"use client";

import { useState } from "react";
import SideBar from "@/components/siderBar/SiderBar";
import ChatSection from "@/components/chatSection/ChatSection";
import useChats from "@/components/chatSection/useChats";
import MobileChatMenu from "@/components/siderBar/MobileChatMenu";

export default function Home() {
  const chatState = useChats();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* 桌面端 Sidebar */}
      <div
        className={`hidden md:block transition-all duration-300 ${
          collapsed ? "md:w-20" : "md:w-1/5"
        }`}
      >
        <SideBar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
          chats={chatState.chats}
          currentChatId={chatState.currentChatId}
          onSelectChat={chatState.selectChat}
          onCreateNewChat={chatState.createNewChat}
          onDeleteChat={chatState.deleteChat}
        />
      </div>

      {/* 主聊天区 */}
      <div className="flex-1 relative transition-all duration-300">
        <div className="md:hidden absolute top-4 left-4 z-20">
          <MobileChatMenu
            chats={chatState.chats}
            currentChatId={chatState.currentChatId}
            onSelectChat={chatState.selectChat}
            onCreateNewChat={chatState.createNewChat}
            onDeleteChat={chatState.deleteChat}
          />
        </div>

        <ChatSection
          currentChat={chatState.currentChat}
          input={chatState.input}
          setInput={chatState.setInput}
          loading={chatState.loading}
          handleSend={chatState.handleSend}
        />
      </div>
    </div>
  );
}
