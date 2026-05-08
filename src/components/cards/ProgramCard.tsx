"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Users, TrendingUp, ArrowRight } from "lucide-react";
import { Program } from "@/types/program";
import { formatCurrency, getProgressPercent } from "@/lib/utils";

interface Props {
  program: Program;
  index?: number;
}

export default function ProgramCard({ program, index = 0 }: Props) {
  const progress = getProgressPercent(program.raised, program.goal);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card-hover bg-white rounded-3xl overflow-hidden border border-slate-100 group"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur text-primary-700 text-xs font-semibold rounded-full">
            {program.category}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-white/90 text-xs">
            <MapPin className="w-3.5 h-3.5" />
            {program.location}
          </div>
          <div className="flex items-center gap-1.5 text-white/90 text-xs">
            <Users className="w-3.5 h-3.5" />
            {program.beneficiaries.toLocaleString("en-IN")} helped
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display font-bold text-xl text-dark mb-2 group-hover:text-primary-700 transition-colors">
          {program.title}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed mb-5 line-clamp-2">
          {program.description}
        </p>

        {/* Progress */}
        <div className="mb-5">
          <div className="flex justify-between text-xs text-slate-500 mb-2">
            <span className="font-semibold text-primary-700">{formatCurrency(program.raised)} raised</span>
            <span>{progress}% of {formatCurrency(program.goal)}</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <TrendingUp className="w-3.5 h-3.5 text-primary-500" />
            {program.volunteers} volunteers
          </div>
          <Link
            href={`/programs/${program.id}`}
            className="flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700 group/link"
          >
            Learn More
            <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
