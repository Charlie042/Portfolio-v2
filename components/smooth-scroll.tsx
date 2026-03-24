"use client";

import Lenis from "lenis/react";

type SmoothScrollProps = {
  children: React.ReactNode;
};

export function SmoothScroll({ children }: SmoothScrollProps) {
  return (
    <Lenis root options={{ autoRaf: true }}>
      {children}
    </Lenis>
  );
}
