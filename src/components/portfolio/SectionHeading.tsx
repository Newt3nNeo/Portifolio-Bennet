import React from "react";
import { motion } from "framer-motion";

type Props = {
  index: string;
  children: React.ReactNode;
};

export default function SectionHeading({ index, children }: Props) {
  return (
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-14 flex flex-wrap items-baseline gap-x-4 gap-y-2"
    >
      <motion.span 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="font-mono text-[11px] font-semibold tabular-nums bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent"
      >
        {index}
      </motion.span>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="hidden h-px w-12 translate-y-[-0.15em] bg-gradient-to-r from-amber-400/60 via-amber-400/30 to-transparent origin-left sm:inline-block"
        aria-hidden
      />
      <motion.span 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="text-[1.1rem] font-semibold leading-none tracking-tight text-white"
      >
        {children}
      </motion.span>
    </motion.h2>
  );
}
