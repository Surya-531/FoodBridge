"use client";
import { motion } from "framer-motion";

interface Props {
  tag?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
}

export default function SectionTitle({ tag, title, highlight, subtitle, center = true }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={center ? "text-center" : ""}
    >
      {tag && (
        <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-primary-600 bg-primary-50 rounded-full mb-4 border border-primary-100">
          {tag}
        </span>
      )}
      <h2 className="font-display text-4xl md:text-5xl font-bold text-dark leading-tight mb-4">
        {title}{" "}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
