// src/features/signup/hooks/useSignupForm.ts
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { signupSchema, SignupSchema } from "../utils/signupSchema";
import { useSignup } from "@/hooks/auth/signup";

export function useSignupForm() {
  const signupMutation = useSignup();

  const form = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
    criteriaMode: "all",
    defaultValues: {
      fullname: "",
      username: "",
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: SignupSchema) {
    console.log("values => ", values);

    signupMutation.mutate(values);
  }

  return {
    form,
    onSubmit,
    isLoading: signupMutation.isPending,
    error: signupMutation.error,
    data: signupMutation.data,
  };
}
