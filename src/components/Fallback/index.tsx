"use client";

import { CircleNotch } from "phosphor-react";

export const Fallback = () => {
  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center">
      <CircleNotch className="animate-rotate text-primary" size={50} />
    </div>
  );
};
