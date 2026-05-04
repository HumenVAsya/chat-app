import type { User, Chat, Message } from "@/src/types";

import usersData from "./users.json";
import chatsData from "./chats.json";
import messagesData from "./messages.json";

const CURRENT_USER_ID = "u_001";

function delay(min = 300, max = 800): Promise<void> {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ─── Auth ───────────────────────────────────────────────────────────────────

export async function fetchCurrentUser(): Promise<User> {
  await delay();
  const user = (usersData as User[]).find((u) => u._id === CURRENT_USER_ID);
  if (!user) throw new Error("Current user not found");
  return user;
}

export async function authCallback(): Promise<User> {
  await delay(200, 400);
  return fetchCurrentUser();
}

// ─── Users ──────────────────────────────────────────────────────────────────

export async function fetchUsers(): Promise<User[]> {
  await delay();
  return (usersData as User[]).filter((u) => u._id !== CURRENT_USER_ID);
}

// ─── Chats ──────────────────────────────────────────────────────────────────

export async function fetchChats(): Promise<Chat[]> {
  await delay();
  return chatsData as Chat[];
}

export async function getOrCreateChat(participantId: string): Promise<Chat> {
  await delay(200, 500);
  const existing = (chatsData as Chat[]).find(
    (c) => c.participant._id === participantId
  );
  if (existing) return existing;

  const participant = (usersData as User[]).find((u) => u._id === participantId);
  if (!participant) throw new Error("User not found");

  const newChat: Chat = {
    _id: `c_${Date.now()}`,
    participant: {
      _id: participant._id,
      name: participant.name,
      email: participant.email,
      avatar: participant.avatar,
    },
    lastMessage: null,
    lastMessageAt: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  };
  return newChat;
}

// ─── Messages ───────────────────────────────────────────────────────────────

export async function fetchMessages(chatId: string): Promise<Message[]> {
  await delay();
  const allMessages = messagesData as Record<string, Message[]>;
  return allMessages[chatId] ?? [];
}

export async function sendMessage(
  chatId: string,
  text: string,
  sender: User
): Promise<Message> {
  await delay(100, 300);
  const message: Message = {
    _id: `m_${Date.now()}`,
    chat: chatId,
    sender: {
      _id: sender._id,
      name: sender.name,
      email: sender.email,
      avatar: sender.avatar,
    },
    text,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  return message;
}

// ─── Online status simulation ───────────────────────────────────────────────

const SIMULATED_ONLINE_IDS = ["u_002", "u_004", "u_006"];

export function getSimulatedOnlineUsers(): Set<string> {
  return new Set(SIMULATED_ONLINE_IDS);
}
