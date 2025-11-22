// components/PrismicProviderWrapper.tsx
"use client";

import { PrismicProvider } from "@prismicio/react";

import Link from "next/link";
import { Heading } from "@/components/Heading/Heading";

const richTextComponents = {
  heading1: ({ children }: any) => (
    <Heading as="h2" size="3xl" className="mb-3 mt-12 first:mt-0 last:mb-0">
      {children}
    </Heading>
  ),
  heading2: ({ children }: any) => (
    <Heading as="h3" size="2xl" className="mb-3 last:mb-0">
      {children}
    </Heading>
  ),
  heading3: ({ children }: any) => (
    <Heading as="h4" size="xl" className="mb-3 last:mb-0">
      {children}
    </Heading>
  ),
  paragraph: ({ children }: any) => (
    <p className="mb-4 last:mb-0">{children}</p>
  ),
  // ...adicione outros componentes se necessário
};

export function PrismicProviderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PrismicProvider
      internalLinkComponent={(props) => <Link {...props} />}
      richTextComponents={richTextComponents}
    >
      {children}
    </PrismicProvider>
  );
}
