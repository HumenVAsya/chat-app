import ChatItem from "@/src/components/ChatItem";
import EmptyUI from "@/src/components/EmptyUI";
import { useChats } from "@/src/hooks/useChats";
import { useChatStore } from "@/src/store/chat";
import type { Chat } from "@/src/types";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";

const ChatsTab = () => {
  const router = useRouter();
  const { data: chats, isLoading, error, refetch } = useChats();
  const { onlineUsers, typingUsers, unreadChats } = useChatStore();

  if (isLoading) {
    return (
      <View className="flex-1 bg-surface items-center justify-center">
        <ActivityIndicator size="large" color="#6EE7B7" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 bg-surface items-center justify-center">
        <Text className="text-red-400 text-lg font-medium">
          Failed to load chats
        </Text>
        <Pressable
          onPress={() => refetch()}
          className="mt-4 px-5 py-2.5 bg-accent rounded-xl"
        >
          <Text className="text-surface-dark font-semibold text-sm">Retry</Text>
        </Pressable>
      </View>
    );
  }

  const handleChatPress = (chat: Chat) => {
    router.push({
      pathname: "/chat/[id]",
      params: {
        id: chat._id,
        participantId: chat.participant._id,
        name: chat.participant.name,
        avatar: chat.participant.avatar,
      },
    });
  };

  return (
    <View className="flex-1 bg-surface">
      <FlatList
        data={chats}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <ChatItem
            chat={item}
            isOnline={onlineUsers.has(item.participant._id)}
            isTyping={typingUsers.get(item._id) === item.participant._id}
            hasUnread={unreadChats.has(item._id)}
            onPress={() => handleChatPress(item)}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: 24,
        }}
        ListHeaderComponent={<Header />}
        ListEmptyComponent={
          <EmptyUI
            title="No chats yet"
            subtitle="Start a conversation!"
            iconName="chatbubbles-outline"
            iconColor="#525258"
            iconSize={64}
            buttonLabel="New Chat"
            onPressButton={() => router.push("/new-chat")}
          />
        }
      />
    </View>
  );
};

export default ChatsTab;

function Header() {
  const router = useRouter();

  return (
    <View className="px-1 pt-2 pb-4">
      <View className="flex-row items-center justify-between">
        <Text className="text-2xl font-bold text-foreground tracking-tight">
          Chats
        </Text>
        <Pressable
          className="size-10 bg-accent rounded-xl items-center justify-center"
          onPress={() => router.push("/new-chat")}
        >
          <Ionicons name="create-outline" size={20} color="#0A0A0C" />
        </Pressable>
      </View>
    </View>
  );
}
