"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useTheme } from "@/lib/theme-context";
import { SCREEN_PATHS, type SharedProps } from "@/lib/types";

export function useSharedProps(): SharedProps {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();

  return {
    navigate: (screen) => router.push(SCREEN_PATHS[screen]),
    darkMode,
    toggleDarkMode,
    isLoggedIn: Boolean(user),
    userName: user?.name || "",
    onLogout: () => {
      void logout().finally(() => router.push("/"));
    },
  };
}
