"use client";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

type Props = { children: React.ReactNode; delay?: number; className?: string; y?: number; as?: "div" | "li" | "section" };

/** Subtle fade-up on first view. Respects reduced-motion. */
export default function Reveal({ children, delay = 0, className, y = 24, as = "div" }: Props) {
  const reduce = useReducedMotion();
  const Tag = m[as];
  return (
    <LazyMotion features={domAnimation} strict>
      <Tag
        className={className}
        initial={reduce ? false : { opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </Tag>
    </LazyMotion>
  );
}
