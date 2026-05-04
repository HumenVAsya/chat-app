import React from "react";
import type { ChatItemProps } from "@/src/types";
import { Image } from "expo-image";
import { View, Text, Pressable } from "react-native";
import { formatDistanceToNow } from "date-fns";

const ChatItem: React.FC<ChatItemProps> = ({
  chat,
  isOnline,
  isTyping,
  hasUnread,
  onPress,
}) => {
  const { participant } = chat;

  return (
    <Pressable
      className="flex-row items-center py-3.5 active:opacity-70"
      onPress={onPress}
    >
      {/* Avatar & online indicator */}
      <View className="relative">
        <Image
          source={participant.avatar}
          style={{ width: 54, height: 54, borderRadius: 27 }}
        />
        {isOnline && (
          <View className="absolute bottom-0.5 right-0.5 size-3.5 bg-emerald-400 rounded-full border-[2.5px] border-surface" />
        )}
      </View>

      {/* Chat info */}
      <View className="flex-1 ml-4">
        <View className="flex-row items-center justify-between">
          <Text
            className={`text-[15px] font-semibold ${
              hasUnread ? "text-accent" : "text-foreground"
            }`}
          >
            {participant.name}
          </Text>

          <View className="flex-row items-center gap-2">
            {hasUnread && (
              <View className="w-2 h-2 bg-accent rounded-full" />
            )}
            <Text className="text-[11px] text-subtle-foreground">
              {chat.lastMessageAt
                ? formatDistanceToNow(new Date(chat.lastMessageAt), {
                    addSuffix: false,
                  })
                : ""}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center justify-between mt-0.5">
          {isTyping ? (
            <Text className="text-[13px] text-accent italic">typing...</Text>
          ) : (
            <Text
              className={`text-[13px] flex-1 mr-3 ${
                hasUnread
                  ? "text-foreground font-medium"
                  : "text-subtle-foreground"
              }`}
              numberOfLines={1}
            >
              {chat.lastMessage?.text || "No messages yet"}
            </Text>
          )}
        </View>
      </View>
    </Pressable>
  );
};

export default ChatItem;
