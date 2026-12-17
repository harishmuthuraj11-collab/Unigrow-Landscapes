import { ReactNode } from "react";
import { FadeIn } from "./FadeIn";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
}

export function SectionReveal({
  children,
  className = "",
  delay = 0,
  x = 0,
  y = 30,
}: SectionRevealProps) {
  return (
    <FadeIn className={className} delay={delay} x={x} y={y}>
      {children}
    </FadeIn>
  );
}
