export interface User {
  _id: string;
  name: string;
  email: string;
  avatar: string;
}

export interface MessageSender {
  _id: string;
  name: string;
  email: string;
  avatar: string;
}

export interface Message {
  _id: string;
  chat: string;
  sender: MessageSender | string;
  text: string;
  createdAt: string;
  updatedAt: string;
}

export interface ChatLastMessage {
  _id: string;
  text: string;
  sender: string;
  createdAt: string;
}

export interface Chat {
  _id: string;
  participant: MessageSender;
  lastMessage: ChatLastMessage | null;
  lastMessageAt: string;
  createdAt: string;
}

// ─── Component Props ────────────────────────────────────────────────────────

export interface ChatItemProps {
  chat: Chat;
  isOnline: boolean;
  isTyping: boolean;
  hasUnread: boolean;
  onPress: () => void;
}

export interface UserItemProps {
  user: User;
  isOnline: boolean;
  onPress: () => void;
}

export interface MessageBubbleProps {
  message: Message;
  isFromMe: boolean;
}

export interface EmptyUIProps {
  title: string;
  subtitle?: string;
  iconName?: string;
  iconColor?: string;
  iconSize?: number;
  buttonLabel?: string;
  onPressButton?: () => void;
}

export interface AnimatedOrbProps {
  colors: [string, string, ...string[]];
  size: number;
  initialX: number;
  initialY: number;
  duration: number;
}
