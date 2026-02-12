// Fake auth API as described in the test task.
// It emulates a network request with a 2000ms delay.

export type LoginPayload = {
  username: string;
  password: string;
};

export type LoginResponse = {
  token: string;
};

export const login = (
  payload: LoginPayload
): Promise<LoginResponse> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const isValid =
        payload.username === "admin" && payload.password === "admin";

      if (isValid) {
        resolve({ token: "mock-auth-token" });
      } else {
        reject(new Error("Неверный логин или пароль"));
      }
    }, 2000);
  });
};

