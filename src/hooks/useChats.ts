import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchChats, getOrCreateChat } from "@/src/mocks/api";
import type { Chat } from "@/src/types";

export const useChats = () => {
  return useQuery<Chat[]>({
    queryKey: ["chats"],
    queryFn: fetchChats,
  });
};

export const useGetOrCreateChat = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (participantId: string) => getOrCreateChat(participantId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chats"] });
    },
  });
};
