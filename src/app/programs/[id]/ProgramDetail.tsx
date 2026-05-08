"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Users, ArrowLeft, Heart, TrendingUp, Share2, CheckCircle } from "lucide-react";
import { Program } from "@/types/program";
import { formatCurrency, getProgressPercent } from "@/lib/utils";
import CTASection from "@/components/sections/CTASection";

export default function ProgramDetail({ program }: { program: Program }) {
  const progress = getProgressPercent(program.raised, program.goal);

  const share = () => {
    if (navigator.share) {
      navigator.share({ title: program.title, text: program.description, url: window.location.href });
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-[55vh] min-h-96 overflow-hidden">
        <img src={program.image} alt={program.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
            <Link href="/programs" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Programs
            </Link>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
              <span className="inline-block px-3 py-1 bg-primary-500 text-white text-xs font-semibold rounded-full mb-4">
                {program.category}
              </span>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">{program.title}</h1>
              <div className="flex flex-wrap gap-4 text-white/70 text-sm">
                <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{program.location}</span>
                <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{program.beneficiaries.toLocaleString("en-IN")} beneficiaries</span>
                <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4" />{program.volunteers} volunteers</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main */}
            <div className="lg:col-span-2 space-y-10">
              {/* Story */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <h2 className="font-display text-3xl font-bold text-dark mb-4">The Story</h2>
                <p className="text-slate-600 leading-relaxed text-lg">{program.longDescription}</p>
              </motion.div>

              {/* Impact stats */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <h2 className="font-display text-2xl font-bold text-dark mb-6">Impact At a Glance</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {program.impact.map((item, i) => (
                    <div key={i} className="bg-primary-50 rounded-2xl p-5 text-center border border-primary-100">
                      <div className="font-display text-2xl font-bold text-primary-700 mb-1">{item.value}</div>
                      <div className="text-xs text-slate-500 font-medium">{item.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Gallery */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <h2 className="font-display text-2xl font-bold text-dark mb-6">Gallery</h2>
                <div className="grid grid-cols-3 gap-3">
                  {program.gallery.map((img, i) => (
                    <div key={i} className={`rounded-2xl overflow-hidden ${i === 0 ? "col-span-2 row-span-2 h-64" : "h-28"}`}>
                      <img src={img} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Timeline */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <h2 className="font-display text-2xl font-bold text-dark mb-6">Journey & Milestones</h2>
                <div className="relative">
                  <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-primary-100" />
                  <div className="space-y-6">
                    {program.timeline.map((item, i) => (
                      <div key={i} className="flex gap-5 items-start pl-2">
                        <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center shrink-0 relative z-10">
                          <CheckCircle className="w-4 h-4 text-white" />
                        </div>
                        <div className="pt-0.5">
                          <div className="text-xs font-semibold text-primary-600 mb-0.5">{item.date}</div>
                          <div className="text-slate-700 font-medium">{item.event}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Donation progress card */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm"
                >
                  <div className="mb-5">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-bold text-2xl text-dark">{formatCurrency(program.raised)}</span>
                      <span className="text-slate-400 text-base self-end">of {formatCurrency(program.goal)}</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
                        className="h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full"
                      />
                    </div>
                    <div className="flex justify-between text-xs text-slate-400 mt-2">
                      <span>{progress}% funded</span>
                      <span>{formatCurrency(program.goal - program.raised)} remaining</span>
                    </div>
                  </div>

                  <Link
                    href="/donate"
                    className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-full font-bold transition-all hover:shadow-lg hover:-translate-y-0.5"
                  >
                    <Heart className="w-5 h-5 fill-white" />
                    Donate to This Program
                  </Link>

                  <button
                    onClick={share}
                    className="w-full flex items-center justify-center gap-2 mt-3 border-2 border-slate-200 hover:border-primary-300 text-slate-600 hover:text-primary-700 py-3 rounded-full font-semibold text-sm transition-all"
                  >
                    <Share2 className="w-4 h-4" />
                    Share This Cause
                  </button>
                </motion.div>

                {/* Key facts */}
                <div className="bg-slate-50 rounded-3xl p-6">
                  <h3 className="font-semibold text-dark mb-4">Quick Facts</h3>
                  <div className="space-y-3">
                    {[
                      { label: "Location", value: program.location },
                      { label: "Category", value: program.category },
                      { label: "Beneficiaries", value: program.beneficiaries.toLocaleString("en-IN") },
                      { label: "Volunteers", value: program.volunteers.toString() },
                    ].map((f) => (
                      <div key={f.label} className="flex justify-between text-sm">
                        <span className="text-slate-500">{f.label}</span>
                        <span className="font-semibold text-dark">{f.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
