// src/components/ScrollToTop.tsx
"use client";

import { CaretCircleUp } from "phosphor-react";

export function ScrollToTop() {
  return (
    <div className="flex justify-center">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="my-10"
      >
        <CaretCircleUp size={50} weight="fill" color="#FFB804" />
      </button>
    </div>
  );
}
