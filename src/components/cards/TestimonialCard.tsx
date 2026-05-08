"use client";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Testimonial } from "@/types/testimonial";

interface Props {
  testimonial: Testimonial;
  index?: number;
}

export default function TestimonialCard({ testimonial, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-primary-100 transition-all duration-300 hover:-translate-y-2"
    >
      <Quote className="w-10 h-10 text-primary-200 mb-6" />
      <p className="text-slate-600 text-base leading-relaxed mb-8 italic">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="flex items-center gap-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-100"
        />
        <div>
          <div className="font-semibold text-dark">{testimonial.name}</div>
          <div className="text-xs text-slate-400">{testimonial.role} · {testimonial.location}</div>
        </div>
      </div>
    </motion.div>
  );
}
