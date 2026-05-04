import React from "react";
import type { UserItemProps } from "@/src/types";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";

const UserItem: React.FC<UserItemProps> = ({ user, isOnline, onPress }) => {
  return (
    <Pressable
      className="flex-row items-center py-3 active:opacity-70"
      onPress={onPress}
    >
      <View className="relative">
        <Image
          source={{ uri: user.avatar }}
          style={{ width: 48, height: 48, borderRadius: 24 }}
        />
        {isOnline && (
          <View className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-[2px] border-surface" />
        )}
      </View>

      <View className="flex-1 ml-3 border-b border-surface-light pb-3">
        <View className="flex-row items-center justify-between">
          <Text
            className="text-foreground font-semibold text-[15px]"
            numberOfLines={1}
          >
            {user.name}
          </Text>
          {isOnline && (
            <Text className="text-[11px] text-accent font-medium">Online</Text>
          )}
        </View>
        <Text className="text-[12px] text-subtle-foreground mt-0.5">
          {user.email}
        </Text>
      </View>
    </Pressable>
  );
};

export default UserItem;
