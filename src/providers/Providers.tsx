"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ShoppingCartProvider } from "@/hooks/useShoppingCard";
import { PrismicProviderWrapper } from "./PrismicProviderWrapper";

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ShoppingCartProvider>
        <PrismicProviderWrapper>{children}</PrismicProviderWrapper>
      </ShoppingCartProvider>
    </QueryClientProvider>
  );
}
