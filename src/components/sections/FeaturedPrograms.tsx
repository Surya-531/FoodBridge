"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProgramCard from "@/components/cards/ProgramCard";
import SectionTitle from "@/components/shared/SectionTitle";
import { programs } from "@/data/programs";

export default function FeaturedPrograms() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <SectionTitle
            tag="Our Programs"
            title="Where Your Donation"
            highlight="Creates Change"
            subtitle="From school meals to emergency relief — explore the programs your generosity powers."
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.slice(0, 3).map((p, i) => (
            <ProgramCard key={p.id} program={p} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
          >
            View All Programs
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
