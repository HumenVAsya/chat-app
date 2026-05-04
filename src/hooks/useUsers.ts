import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "@/src/mocks/api";
import type { User } from "@/src/types";

export const useUsers = () => {
  return useQuery<User[]>({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });
};
