"use client";

import { useEffect, useState } from "react";
import { getOpenStatus } from "@/lib/hours";

export function OpenStatus() {
  const [status, setStatus] = useState<ReturnType<typeof getOpenStatus> | null>(null);
  useEffect(() => setStatus(getOpenStatus()), []);
  return (
    <p className="flex min-h-7 items-center gap-2.5 font-bold text-[color:var(--ink)]">
      <span aria-hidden="true" className={`h-3 w-3 rounded-full ${status?.isOpen ? "bg-emerald-600" : "bg-amber-500"}`} />
      {status ? (status.isOpen ? `The clinic is open now. ${status.text}.` : `The clinic is closed now. ${status.text}.`) : "Checking opening hours"}
    </p>
  );
}
