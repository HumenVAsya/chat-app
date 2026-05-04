import { create } from "zustand";
import type { Chat, Message, MessageSender } from "@/src/types";
import { getSimulatedOnlineUsers } from "@/src/mocks/api";
import { QueryClient } from "@tanstack/react-query";

interface ChatStore {
  isConnected: boolean;
  onlineUsers: Set<string>;
  typingUsers: Map<string, string>;
  unreadChats: Set<string>;
  currentChatId: string | null;
  queryClient: QueryClient | null;

  initialize: (queryClient: QueryClient) => void;
  joinChat: (chatId: string) => void;
  leaveChat: (chatId: string) => void;
  sendMessage: (chatId: string, text: string, currentUser: MessageSender) => void;
  sendTyping: (chatId: string, isTyping: boolean) => void;
  simulateIncomingTyping: (chatId: string, userId: string) => void;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  isConnected: false,
  onlineUsers: new Set<string>(),
  typingUsers: new Map<string, string>(),
  unreadChats: new Set<string>(),
  currentChatId: null,
  queryClient: null,

  initialize: (queryClient) => {
    set({
      isConnected: true,
      onlineUsers: getSimulatedOnlineUsers(),
      queryClient,
    });
  },

  joinChat: (chatId) => {
    set((state) => {
      const unreadChats = new Set(state.unreadChats);
      unreadChats.delete(chatId);
      return { currentChatId: chatId, unreadChats };
    });
  },

  leaveChat: () => {
    set({ currentChatId: null });
  },

  sendMessage: (chatId, text, currentUser) => {
    const { queryClient } = get();
    if (!queryClient) return;

    const newMessage: Message = {
      _id: `m_${Date.now()}`,
      chat: chatId,
      sender: currentUser,
      text,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    queryClient.setQueryData<Message[]>(["messages", chatId], (old) => {
      if (!old) return [newMessage];
      return [...old, newMessage];
    });

    queryClient.setQueryData<Chat[]>(["chats"], (oldChats) =>
      oldChats?.map((chat) => {
        if (chat._id === chatId) {
          return {
            ...chat,
            lastMessage: {
              _id: newMessage._id,
              text: newMessage.text,
              sender: currentUser._id,
              createdAt: newMessage.createdAt,
            },
            lastMessageAt: newMessage.createdAt,
          };
        }
        return chat;
      })
    );

    // Simulate a bot reply after 1.5–3s
    const chats = queryClient.getQueryData<Chat[]>(["chats"]);
    const chat = chats?.find((c) => c._id === chatId);
    if (chat) {
      const participantId = chat.participant._id;

      // Show typing indicator
      setTimeout(() => {
        get().simulateIncomingTyping(chatId, participantId);
      }, 800);

      // Send reply
      setTimeout(() => {
        const replies = [
          "Got it, thanks! 👍",
          "Interesting, let me think about that.",
          "Makes sense! I'll follow up shortly.",
          "Cool, I'll check it out.",
          "Ha, nice one! 😄",
          "Agreed, let's go with that approach.",
          "Sure thing, will do!",
        ];
        const replyText = replies[Math.floor(Math.random() * replies.length)];

        const replyMessage: Message = {
          _id: `m_reply_${Date.now()}`,
          chat: chatId,
          sender: {
            _id: chat.participant._id,
            name: chat.participant.name,
            email: chat.participant.email,
            avatar: chat.participant.avatar,
          },
          text: replyText,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        // Clear typing indicator
        set((state) => {
          const typingUsers = new Map(state.typingUsers);
          typingUsers.delete(chatId);
          return { typingUsers };
        });

        queryClient.setQueryData<Message[]>(["messages", chatId], (old) => {
          if (!old) return [replyMessage];
          return [...old, replyMessage];
        });

        queryClient.setQueryData<Chat[]>(["chats"], (oldChats) =>
          oldChats?.map((c) => {
            if (c._id === chatId) {
              return {
                ...c,
                lastMessage: {
                  _id: replyMessage._id,
                  text: replyMessage.text,
                  sender: chat.participant._id,
                  createdAt: replyMessage.createdAt,
                },
                lastMessageAt: replyMessage.createdAt,
              };
            }
            return c;
          })
        );

        // Mark as unread if user is not viewing this chat
        const { currentChatId } = get();
        if (currentChatId !== chatId) {
          set((state) => ({
            unreadChats: new Set([...state.unreadChats, chatId]),
          }));
        }
      }, 2000 + Math.random() * 1500);
    }
  },

  sendTyping: (_chatId, _isTyping) => {
    // No-op in mock — typing is simulated on incoming side
  },

  simulateIncomingTyping: (chatId, userId) => {
    set((state) => {
      const typingUsers = new Map(state.typingUsers);
      typingUsers.set(chatId, userId);
      return { typingUsers };
    });
  },
}));
