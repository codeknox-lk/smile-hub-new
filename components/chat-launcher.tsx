"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot } from "lucide-react";

export function ChatLauncher() {
  const pathname = usePathname();
  if (pathname === "/ask" || pathname.startsWith("/admin")) return null;
  return (
    <Link href="/ask" className="fixed bottom-6 right-6 z-40 hidden h-14 items-center gap-2 rounded-full bg-[color:var(--accent-strong)] px-4 text-sm font-bold text-white shadow-xl md:flex">
      <Bot className="h-5 w-5" /> Ask us
    </Link>
  );
}
