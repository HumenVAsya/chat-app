import { Stack } from "expo-router";
import "../global.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { useChatStore } from "@/src/store/chat";
import { useQueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient();

function StoreInitializer() {
  const qc = useQueryClient();
  const initialize = useChatStore((s) => s.initialize);

  useEffect(() => {
    initialize(qc);
  }, [initialize, qc]);

  return null;
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <StoreInitializer />
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#0A0A0C" },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ animation: "fade" }} />
        <Stack.Screen
          name="new-chat"
          options={{
            animation: "slide_from_bottom",
            presentation: "modal",
            gestureEnabled: true,
          }}
        />
      </Stack>
    </QueryClientProvider>
  );
}
