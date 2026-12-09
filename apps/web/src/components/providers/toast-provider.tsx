"use client";

import { Toaster } from "react-hot-toast";

export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={10}
      toastOptions={{
        duration: 3500,
        style: {
          background: "#111827",
          color: "#ffffff",
          borderRadius: "12px",
          padding: "14px 18px",
          fontSize: "14px",
        },
        success: {
          duration: 3000,
          iconTheme: {
            primary: "#14B8A6",
            secondary: "#ffffff",
          },
        },
        error: {
          duration: 4000,
        },
      }}
    />
  );
}
