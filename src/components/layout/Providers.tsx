"use client";

import { ReactNode } from "react";
import { Toaster } from "sonner";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#0f172a",
            border: "1px solid rgba(37,99,235,0.25)",
            color: "#f8fafc",
          },
        }}
      />
    </>
  );
}
