import { useQuery, useMutation } from "@tanstack/react-query";
import { fetchCurrentUser, authCallback } from "@/src/mocks/api";

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: fetchCurrentUser,
  });
};

export const useAuthCallback = () => {
  return useMutation({
    mutationFn: authCallback,
  });
};
