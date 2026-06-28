"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type LoginFormValues, loginSchema } from "@/lib/validations/auth";

type LoginFormProps = {
  nextPath: string;
};

type LoginErrorResponse = {
  message?: string;
  fieldErrors?: Partial<Record<keyof LoginFormValues, string[]>>;
};

type LoginSuccessResponse = {
  session: {
    userId: string;
    name: string;
    email: string;
    role: string;
    workspace: string;
  };
};

const rememberedEmailKey = "taskflow.rememberedEmail";

export function LoginForm({ nextPath }: LoginFormProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
  });

  useEffect(() => {
    const rememberedEmail = window.localStorage.getItem(rememberedEmailKey);

    if (rememberedEmail) {
      form.reset({
        email: rememberedEmail,
        password: "",
        rememberMe: true,
      });
    }
  }, [form]);

  const loginMutation = useMutation<
    LoginSuccessResponse,
    LoginErrorResponse,
    LoginFormValues
  >({
    mutationFn: async (values: LoginFormValues) => {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as
        | LoginErrorResponse
        | LoginSuccessResponse;

      if (!response.ok) {
        throw payload as LoginErrorResponse;
      }

      return payload as LoginSuccessResponse;
    },
    onSuccess: () => {
      if (form.getValues("rememberMe")) {
        window.localStorage.setItem(
          rememberedEmailKey,
          form.getValues("email"),
        );
      } else {
        window.localStorage.removeItem(rememberedEmailKey);
      }

      router.push(nextPath);
      router.refresh();
    },
    onError: (error) => {
      setServerError(error.message ?? "Unable to sign in. Please try again.");

      if (error.fieldErrors) {
        for (const [field, messages] of Object.entries(error.fieldErrors)) {
          const message = messages?.[0];

          if (message) {
            form.setError(field as keyof LoginFormValues, { message });
          }
        }
      }
    },
  });

  const handleSubmit = form.handleSubmit((values) => {
    setServerError(null);
    loginMutation.mutate(values);
  });

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <Input
        label="Work email"
        type="email"
        autoComplete="email"
        error={form.formState.errors.email?.message}
        {...form.register("email")}
      />

      <Input
        label="Password"
        type="password"
        autoComplete="current-password"
        error={form.formState.errors.password?.message}
        {...form.register("password")}
      />

      <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-slate-300 text-slate-950"
          {...form.register("rememberMe")}
        />
        Remember me on this device
      </label>

      {serverError ? (
        <div
          role="alert"
          className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          {serverError}
        </div>
      ) : null}

      <Button
        className="w-full"
        disabled={loginMutation.isPending}
        type="submit"
      >
        {loginMutation.isPending ? "Signing in..." : "Sign in"}
      </Button>

      <p className="text-center text-xs text-slate-500">
        Demo access: `sarah@taskflow.dev` / `taskflow123`
      </p>
    </form>
  );
}
