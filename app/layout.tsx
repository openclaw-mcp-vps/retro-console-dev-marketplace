import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RetroForge — Marketplace for Homebrew Retro Gaming",
  description: "Connect with retro console builders, indie game developers, and hardware enthusiasts. Buy, sell, and collaborate on custom retro gaming projects."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ed91f970-0dd3-4561-b307-971219dd4363"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
