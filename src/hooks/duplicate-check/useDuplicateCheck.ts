//* src/hooks/duplicate-check/useDuplicateCheck.ts

import { api } from "@/lib/api";
import { useMutation } from "@tanstack/react-query";

export interface DuplicateCheck {
  context: "user";
  attribute: string;
  value: string;
}

export interface DuplicateCheckResponse {
  success: boolean;
  payload: {
    errors: Record<string, string[]>;
  };
}

export const useDuplicateCheck = () => {
  return useMutation<DuplicateCheckResponse, Error, DuplicateCheck>({
    mutationFn: async (params) => {
      const response = await api
        .post("duplicate-check", { json: params })
        .json<DuplicateCheckResponse>();

      return response;
    },
  });
};
