import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
}

function AnimatedChar({
  char,
  index,
  total,
  progress,
}: {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / Math.max(1, total);
  const end = Math.min(1, start + 1 / Math.max(1, total));
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span aria-hidden="true" className="opacity-0">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
      >
        {char}
      </motion.span>
    </span>
  );
}

export function AnimatedText({ text, className = "" }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  if (prefersReduced) {
    return (
      <p ref={containerRef} className={className}>
        {text}
      </p>
    );
  }

  const words = text.split(" ");
  const totalChars = text.length;
  let runningIndex = 0;

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, wIdx) => {
        const chars = word.split("");
        const wordStartIndex = runningIndex;
        runningIndex += chars.length + 1;

        return (
          <span key={`${wIdx}-${word}`} className="inline">
            <span className="inline-block whitespace-nowrap">
              {chars.map((char, cIdx) => (
                <AnimatedChar
                  key={`${wIdx}-${cIdx}`}
                  char={char}
                  index={wordStartIndex + cIdx}
                  total={totalChars}
                  progress={scrollYProgress}
                />
              ))}
            </span>
            {wIdx < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}
