import { useQuery } from "@tanstack/react-query";
import { fetchMessages } from "@/src/mocks/api";
import type { Message } from "@/src/types";

export const useMessages = (chatId: string) => {
  return useQuery<Message[]>({
    queryKey: ["messages", chatId],
    queryFn: () => fetchMessages(chatId),
    enabled: !!chatId,
  });
};
