"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import ProgramCard from "@/components/cards/ProgramCard";
import CTASection from "@/components/sections/CTASection";
import { programs, programCategories } from "@/data/programs";

export default function ProgramsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = programs.filter((p) => {
    const matchQ = p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.location.toLowerCase().includes(query.toLowerCase());
    const matchC = category === "All" || p.category === category;
    return matchQ && matchC;
  });

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-white/15 border border-white/25 rounded-full text-white/90 text-xs font-semibold tracking-widest uppercase mb-6">
              Our Programs
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Every Program,
              <br />
              <span className="text-primary-300 italic">a Real Story</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              From emergency relief to long-term nutrition programs — discover how FoodBridge is building a hunger-free India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-10 bg-white sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search programs..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 border-2 border-slate-200 focus:border-primary-500 rounded-full text-sm outline-none transition-colors"
              />
            </div>

            {/* Category chips */}
            <div className="flex flex-wrap gap-2 items-center">
              <SlidersHorizontal className="w-4 h-4 text-slate-400" />
              {programCategories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    category === c
                      ? "bg-primary-600 text-white shadow-lg shadow-primary-200"
                      : "bg-slate-100 text-slate-600 hover:bg-primary-50 hover:text-primary-700"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 mesh-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <p className="text-slate-500 text-sm">
              Showing <span className="font-semibold text-dark">{filtered.length}</span> program{filtered.length !== 1 ? "s" : ""}
            </p>
          </div>

          {filtered.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((p, i) => (
                <ProgramCard key={p.id} program={p} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-display text-2xl font-bold text-dark mb-2">No programs found</h3>
              <p className="text-slate-500">Try a different search term or category.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
