import { Inter, Unbounded } from "next/font/google";
import type { Metadata } from "next";
import { cn } from "@/shared/lib/utils";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter"
});

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded"
});

export const metadata: Metadata = {
  title: "Nontransitive game",
  description: "Nontransitive game, create your own conditions!"
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "dark antialiased", inter.variable, unbounded.variable)}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
