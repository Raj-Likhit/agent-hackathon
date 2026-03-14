"use client";

import { DynamicStateProvider } from "@/lib/DynamicStateContext";
import { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <DynamicStateProvider>
      {children}
    </DynamicStateProvider>
  );
}
