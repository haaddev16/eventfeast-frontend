import type { Metadata } from "next";
import Providers from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "EventFeast — Event Catering & Decor Estimator",
  description:
    "Estimate food quantities and catering costs for Pakistani weddings, birthdays, aqiqah, and corporate events.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
