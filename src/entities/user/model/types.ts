export type User = {
  id: string;
  createdAt: string;
  name: string;
  avatar: string;
  email?: string;
};

export type UserCreatePayload = Omit<User, "id" | "createdAt">;

export type UserUpdatePayload = User;

