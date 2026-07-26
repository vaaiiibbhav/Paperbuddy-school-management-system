"use client";
import { useEffect } from "react";
import { motion, stagger, useAnimate } from "motion/react";
import { cn } from "@/lib/utils";

export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 0.5,
  gradientWords = [],
}: {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
  gradientWords?: string[];
}) => {
  const [scope, animate] = useAnimate();
  const wordsArray = words.split(" ");
  useEffect(() => {
    // scope.current is attached to the DOM by the time this effect runs
    // (useEffect fires after commit) — reading it as a dependency wouldn't
    // do anything useful anyway since ref mutations don't trigger re-runs,
    // so this only needs to fire once, on mount.
    animate(
      "span",
      {
        opacity: 1,
        filter: filter ? "blur(0px)" : "none",
      },
      {
        duration: duration ? duration : 1,
        delay: stagger(0.15),
      }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentionally run once on mount, see comment above
  }, []);

  const renderWords = () => {
    return (
      <motion.div ref={scope}>
        {wordsArray.map((word, idx) => {
          const isGradient = gradientWords.includes(word.replace(/[.,]/g, ""));
          return (
            <motion.span
              key={word + idx}
              className={cn(
                "opacity-0",
                isGradient
                  ? "bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent"
                  : "text-slate-100"
              )}
              style={{
                filter: filter ? "blur(10px)" : "none",
              }}
            >
              {word}{" "}
            </motion.span>
          );
        })}
      </motion.div>
    );
  };

  return (
    <div className={cn("font-bold", className)}>
      {renderWords()}
    </div>
  );
};