"use client";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import AnimatedCounter from "@/components/shared/AnimatedCounter";

interface Props {
  icon: LucideIcon;
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
  color?: string;
  index?: number;
}

export default function ImpactCard({ icon: Icon, value, label, prefix = "", suffix = "", color = "primary", index = 0 }: Props) {
  const colors: Record<string, string> = {
    primary: "bg-primary-50 text-primary-600",
    amber: "bg-amber-50 text-amber-600",
    blue: "bg-blue-50 text-blue-600",
    rose: "bg-rose-50 text-rose-600",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
    >
      <div className={`w-16 h-16 ${colors[color]} rounded-2xl flex items-center justify-center mx-auto mb-5`}>
        <Icon className="w-8 h-8" />
      </div>
      <div className="font-display text-4xl font-bold text-dark mb-2">
        <AnimatedCounter end={value} prefix={prefix} suffix={suffix} />
      </div>
      <div className="text-slate-500 text-sm font-medium">{label}</div>
    </motion.div>
  );
}
