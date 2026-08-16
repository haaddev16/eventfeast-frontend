"use client";

import Landing from "@/screens/Landing";
import { useAuth } from "@/lib/auth-context";
import { useSharedProps } from "@/lib/use-shared-props";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const shared = useSharedProps();
  const { user } = useAuth();
  const router = useRouter();

  return (
    <Landing
      {...shared}
      onGetStarted={() => router.push(user ? "/dashboard" : "/auth")}
    />
  );
}
