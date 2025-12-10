//* src/hooks/auth/useSignup.ts

import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { User } from "@/types/user";

export type SignupPayload = Pick<
  User,
  "fullname" | "username" | "email" | "password"
>;

export type SignupResponse = User;

export const useSignup = () => {
  return useMutation<SignupResponse, Error, SignupPayload>({
    mutationFn: async (payload) => {
      return api
        .post("auth/signup", {
          json: payload,
        })
        .json<SignupResponse>();
    },

    onSuccess: (user) => {
      console.log("🟢 Usuario registrado:", user);
    },

    onError: (error) => {
      console.error("❌ Error en signup:", error.message);
    },
  });
};
