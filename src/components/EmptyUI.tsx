import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import type { EmptyUIProps } from "@/src/types";

const EmptyUI: React.FC<EmptyUIProps> = ({
  title,
  subtitle,
  iconName = "chatbubbles-outline",
  iconColor = "#525258",
  iconSize = 64,
  buttonLabel,
  onPressButton,
}) => {
  return (
    <View className="flex-1 items-center justify-center py-20">
      {iconName && (
        <Ionicons name={iconName as any} size={iconSize} color={iconColor} />
      )}
      <Text className="text-muted-foreground text-lg mt-4 font-medium">
        {title}
      </Text>
      {subtitle ? (
        <Text className="text-subtle-foreground text-sm mt-1">{subtitle}</Text>
      ) : null}
      {buttonLabel && onPressButton ? (
        <Pressable
          className="mt-6 bg-accent px-6 py-3.5 rounded-xl"
          onPress={onPressButton}
        >
          <Text className="text-surface-dark font-semibold text-sm">
            {buttonLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

export default EmptyUI;
