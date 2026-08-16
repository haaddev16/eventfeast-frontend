"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Auth from "@/screens/Auth";
import { useAuth } from "@/lib/auth-context";
import { useSharedProps } from "@/lib/use-shared-props";

export default function AuthPage() {
  const shared = useSharedProps();
  const { user, loading, login, signup } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) router.replace("/dashboard");
  }, [loading, user, router]);

  return (
    <Auth
      {...shared}
      onAuth={async ({ mode, name, email, password }) => {
        if (mode === "signup") await signup(name, email, password);
        else await login(email, password);
        router.push("/dashboard");
      }}
    />
  );
}
