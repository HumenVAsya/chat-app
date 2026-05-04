import { useCurrentUser } from "@/src/hooks/useAuth";
import { View, Text, ScrollView, Pressable, Alert } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";

const MENU_SECTIONS = [
  {
    title: "Account",
    items: [
      { icon: "person-outline", label: "Edit Profile", color: "#6EE7B7" },
      { icon: "shield-checkmark-outline", label: "Privacy & Security", color: "#34D399" },
      { icon: "notifications-outline", label: "Notifications", value: "On", color: "#818CF8" },
    ],
  },
  {
    title: "Preferences",
    items: [
      { icon: "moon-outline", label: "Dark Mode", value: "On", color: "#A78BFA" },
      { icon: "language-outline", label: "Language", value: "English", color: "#F472B6" },
      { icon: "cloud-outline", label: "Data & Storage", value: "1.2 GB", color: "#2DD4BF" },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: "help-circle-outline", label: "Help Center", color: "#FBBF24" },
      { icon: "chatbubble-outline", label: "Contact Us", color: "#60A5FA" },
      { icon: "star-outline", label: "Rate the App", color: "#6EE7B7" },
    ],
  },
];

const ProfileTab = () => {
  const { data: user } = useCurrentUser();

  const handleLogout = () => {
    Alert.alert("Demo Mode", "This is a frontend-only prototype. Logout is disabled.");
  };

  return (
    <ScrollView
      className="bg-surface-dark"
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      {/* Header */}
      <View className="relative">
        <View className="items-center mt-10">
          <View className="relative">
            <View className="rounded-full border-2 border-accent">
              <Image
                source={user?.avatar ?? "https://i.pravatar.cc/150?u=default"}
                style={{ width: 100, height: 100, borderRadius: 50 }}
              />
            </View>

            <Pressable className="absolute bottom-1 right-1 w-8 h-8 bg-accent rounded-full items-center justify-center border-2 border-surface-dark">
              <Ionicons name="camera" size={16} color="#0A0A0C" />
            </Pressable>
          </View>

          {/* Name & Email */}
          <Text className="text-2xl font-bold text-foreground mt-4">
            {user?.name ?? "User"}
          </Text>

          <Text className="text-muted-foreground mt-1">
            {user?.email ?? "user@email.com"}
          </Text>

          <View className="flex-row items-center mt-3 bg-emerald-400/15 px-3 py-1.5 rounded-full">
            <View className="w-2 h-2 bg-emerald-400 rounded-full mr-2" />
            <Text className="text-emerald-400 text-sm font-medium">Online</Text>
          </View>
        </View>
      </View>

      {/* Menu Sections */}
      {MENU_SECTIONS.map((section) => (
        <View key={section.title} className="mt-6 mx-5">
          <Text className="text-subtle-foreground text-[11px] font-semibold uppercase tracking-widest mb-2 ml-1">
            {section.title}
          </Text>
          <View className="bg-surface-card rounded-2xl overflow-hidden">
            {section.items.map((item, index) => (
              <Pressable
                key={item.label}
                className={`flex-row items-center px-4 py-3.5 active:bg-surface-light ${
                  index < section.items.length - 1
                    ? "border-b border-surface-light"
                    : ""
                }`}
              >
                <View
                  className="w-9 h-9 rounded-xl items-center justify-center"
                  style={{ backgroundColor: `${item.color}18` }}
                >
                  <Ionicons
                    name={item.icon as any}
                    size={20}
                    color={item.color}
                  />
                </View>
                <Text className="flex-1 ml-3 text-foreground font-medium text-[15px]">
                  {item.label}
                </Text>
                {item.value && (
                  <Text className="text-subtle-foreground text-sm mr-1">
                    {item.value}
                  </Text>
                )}
                <Ionicons name="chevron-forward" size={18} color="#525258" />
              </Pressable>
            ))}
          </View>
        </View>
      ))}

      {/* Logout Button */}
      <Pressable
        className="mx-5 mt-8 bg-red-500/10 rounded-2xl py-4 items-center active:opacity-70 border border-red-500/20"
        onPress={handleLogout}
      >
        <View className="flex-row items-center">
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text className="ml-2 text-red-500 font-semibold">Log Out</Text>
        </View>
      </Pressable>
    </ScrollView>
  );
};

export default ProfileTab;
