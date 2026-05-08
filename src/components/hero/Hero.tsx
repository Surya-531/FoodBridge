"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play, Heart, MapPin, Users, Utensils } from "lucide-react";
import AnimatedCounter from "@/components/shared/AnimatedCounter";

export default function Hero() {
  return (
    <section className="relative min-h-screen hero-gradient flex items-center overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/20 rounded-full blob float-animate" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-accent/20 rounded-full blob float-animate-2" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/3 rounded-full" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white/90 text-sm font-medium mb-8"
            >
              <span className="w-2 h-2 bg-primary-400 rounded-full pulse-green" />
              Live — 2.8M+ meals served across India
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6"
            >
              Rescue Food.
              <br />
              <span className="text-primary-400">Feed Lives.</span>
              <br />
              <span className="text-white/70 text-4xl sm:text-5xl italic font-normal">
                Build Hope.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg text-white/70 max-w-lg leading-relaxed mb-10"
            >
              FoodBridge connects restaurants, farms, and communities to turn food waste into hope. Every meal rescued is a family fed, a child nourished, a life changed.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/donate"
                className="flex items-center gap-2 bg-primary-500 hover:bg-primary-400 text-white px-8 py-4 rounded-full font-semibold text-base transition-all hover:shadow-xl hover:shadow-primary-500/40 hover:-translate-y-1"
              >
                <Heart className="w-5 h-5" />
                Donate Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/programs"
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-base transition-all hover:-translate-y-1"
              >
                <Play className="w-4 h-4 fill-white" />
                Explore Programs
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-6 mt-10 pt-8 border-t border-white/10"
            >
              {[
                { label: "FCRA Registered", icon: "✓" },
                { label: "80G Tax Exempt", icon: "✓" },
                { label: "GiveIndia Certified", icon: "✓" },
              ].map((b) => (
                <div key={b.label} className="flex items-center gap-1.5 text-white/60 text-xs">
                  <span className="text-primary-400 font-bold">{b.icon}</span>
                  {b.label}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Floating cards */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Main card */}
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-8 rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80"
                  alt="Children eating"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Floating stat cards */}
              <motion.div
                className="absolute top-4 -left-8 glass rounded-2xl p-4 shadow-xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                    <Utensils className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <div className="font-bold text-dark text-lg leading-none">
                      <AnimatedCounter end={2800000} suffix="+" />
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">Meals Served</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-4 -right-8 glass rounded-2xl p-4 shadow-xl"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <div className="font-bold text-dark text-lg leading-none">1,200+</div>
                    <div className="text-xs text-slate-500 mt-0.5">Volunteers</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-1/2 -right-4 glass rounded-2xl p-3 shadow-xl"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary-600" />
                  <span className="text-xs font-semibold text-dark">48 NGO Partners</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: 2800000, label: "Meals Served", suffix: "+", prefix: "" },
            { value: 1200, label: "Volunteers", suffix: "+", prefix: "" },
            { value: 340, label: "Tonnes Rescued", suffix: "T", prefix: "" },
            { value: 48, label: "NGO Partners", suffix: "", prefix: "" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="glass rounded-2xl p-5 text-center"
            >
              <div className="font-display text-2xl md:text-3xl font-bold text-white mb-1">
                <AnimatedCounter end={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="text-white/60 text-sm">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
