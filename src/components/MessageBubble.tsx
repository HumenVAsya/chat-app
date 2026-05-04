import React from "react";
import type { MessageBubbleProps, MessageSender } from "@/src/types";
import { View, Text } from "react-native";
import { format } from "date-fns";

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isFromMe }) => {
  const timestamp = format(new Date(message.createdAt), "HH:mm");

  return (
    <View className={`flex-row ${isFromMe ? "justify-end" : "justify-start"}`}>
      <View
        className={`max-w-[78%] px-4 py-2.5 ${
          isFromMe
            ? "bg-accent rounded-2xl rounded-br-md"
            : "bg-surface-card rounded-2xl rounded-bl-md border border-surface-light"
        }`}
      >
        <Text
          className={`text-[14px] leading-5 ${
            isFromMe ? "text-surface-dark" : "text-foreground"
          }`}
        >
          {message.text}
        </Text>
        <Text
          className={`text-[10px] mt-1 self-end ${
            isFromMe ? "text-surface-dark/60" : "text-subtle-foreground"
          }`}
        >
          {timestamp}
        </Text>
      </View>
    </View>
  );
};

export default MessageBubble;
