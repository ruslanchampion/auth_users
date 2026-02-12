import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { http } from "shared/api/http";
import {
  User,
  UserCreatePayload,
  UserUpdatePayload
} from "entities/user/model/types";

const USERS_QUERY_KEY = ["users"];

export const getUsers = async (): Promise<User[]> => {
  const response = await http.get<User[]>("/users");
  return response.data;
};

export const createUser = async (
  payload: UserCreatePayload
): Promise<User> => {
  const response = await http.post<User>("/users", payload);
  return response.data;
};

export const updateUser = async (
  payload: UserUpdatePayload
): Promise<User> => {
  const { id, ...rest } = payload;
  const response = await http.put<User>(`/users/${id}`, {
    id,
    ...rest
  });
  return response.data;
};

export const useUsersQuery = () => {
  return useQuery({
    queryKey: USERS_QUERY_KEY,
    queryFn: getUsers
  });
};

export const useCreateUserMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
    }
  });
};

export const useUpdateUserMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
    }
  });
};

