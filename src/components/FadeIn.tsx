import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type ElementTag = "div" | "section" | "article" | "header" | "span" | "p" | "h1" | "h2" | "h3";

interface FadeInProps {
  children: ReactNode;
  as?: ElementTag;
  className?: string;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  immediate?: boolean;
}

const MOTION_COMPONENTS = {
  div: motion.create("div"),
  section: motion.create("section"),
  article: motion.create("article"),
  header: motion.create("header"),
  span: motion.create("span"),
  p: motion.create("p"),
  h1: motion.create("h1"),
  h2: motion.create("h2"),
  h3: motion.create("h3"),
} as const;

export function FadeIn({
  children,
  as = "div",
  className = "",
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  immediate = false,
}: FadeInProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const Component = MOTION_COMPONENTS[as];
  const transition = {
    duration,
    delay,
    ease: [0.25, 0.1, 0.25, 1] as const,
  };

  if (immediate) {
    return (
      <Component
        initial={{ opacity: 0, x, y }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={transition}
        className={className}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={transition}
      className={className}
    >
      {children}
    </Component>
  );
}
