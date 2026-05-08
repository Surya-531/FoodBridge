"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Heart, ArrowRight, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden bg-primary-600">
      {/* Background decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/5 rounded-full blob" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-white/5 rounded-full blob" style={{animationDelay: "3s"}} />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 rounded-full text-white/90 text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            Join 1,200+ volunteers making a difference
          </div>

          <h2 className="font-display text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            1 Meal = 1 Hope.
            <br />
            <span className="text-primary-200 italic font-normal text-4xl md:text-5xl">
              What will yours create?
            </span>
          </h2>

          <p className="text-xl text-white/70 leading-relaxed mb-12 max-w-2xl mx-auto">
            Every rupee you give today rescues real food and feeds a real person. 
            No overhead. No waste. Just direct impact.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary-700 hover:bg-primary-50 px-10 py-4 rounded-full font-bold text-base transition-all hover:shadow-2xl hover:-translate-y-1"
            >
              <Heart className="w-5 h-5 fill-primary-600" />
              Donate Now — Every ₹1 Counts
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white hover:bg-white/10 px-10 py-4 rounded-full font-semibold text-base transition-all hover:-translate-y-1"
            >
              See Where It Goes
            </Link>
          </div>

          {/* Micro-trust */}
          <div className="mt-10 flex flex-wrap justify-center gap-8 text-white/50 text-sm">
            {["No donation too small", "100% transparent", "FCRA registered", "80G Tax benefit"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <span className="text-primary-300">✓</span> {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
