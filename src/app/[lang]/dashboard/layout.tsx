"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import NextTopLoader from "nextjs-toploader";
import { useState } from "react";
import { ToastContainer } from "react-toastify";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <html lang="az">
      <body>
        <QueryClientProvider client={queryClient}>
          <NextTopLoader color="#00645B" height={3} />
          {children}
          <ToastContainer position="bottom-right" autoClose={5000} />
        </QueryClientProvider>
      </body>
    </html>
  );
}
