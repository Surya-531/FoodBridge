"use client";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Target, Globe, Heart, Leaf, TrendingUp, Award, Users, Utensils } from "lucide-react";
import SectionTitle from "@/components/shared/SectionTitle";
import AnimatedCounter from "@/components/shared/AnimatedCounter";
import CTASection from "@/components/sections/CTASection";
import { impactData } from "@/data/stats";
import { testimonials } from "@/data/testimonials";

const milestones = [
  { year: "2021", title: "FoodBridge Founded", desc: "Started with 3 volunteers and 1 partner restaurant in Chennai." },
  { year: "2022", title: "10,000 Meals Milestone", desc: "Expanded to Mumbai and Bengaluru. First NGO partnership signed." },
  { year: "2023", title: "Emergency Response Program", desc: "Deployed disaster relief during floods in Assam and Maharashtra." },
  { year: "2024", title: "Pan-India Scale", desc: "8 states, 48 NGO partners, 1.2M+ meals served this year alone." },
  { year: "2025", title: "2.8M Meals & Beyond", desc: "Launched Farmer Surplus Connect. Targeting 5M meals by 2026." },
];

const sdgs = [
  { num: "2", label: "Zero Hunger" },
  { num: "3", label: "Good Health" },
  { num: "10", label: "Reduced Inequalities" },
  { num: "17", label: "Partnerships" },
];

const teamValues = [
  { icon: Heart, title: "Compassion First", desc: "Every decision is guided by empathy for those we serve." },
  { icon: Target, title: "Radical Transparency", desc: "We publish every rupee collected and spent, publicly." },
  { icon: TrendingUp, title: "Measurable Impact", desc: "We track outcomes, not just outputs. Real change matters." },
  { icon: Globe, title: "Systemic Change", desc: "We are building a movement, not just delivering meals." },
];

export default function ImpactPage() {
  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-0 w-80 h-80 bg-white/5 rounded-full blob float-animate" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 bg-white/15 border border-white/25 rounded-full text-white/90 text-xs font-semibold tracking-widest uppercase mb-6">
              Our Impact
            </span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              The Numbers Behind
              <br />
              <span className="text-primary-300 italic">the Mission</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              We believe in radical transparency. Here is every number, every milestone, every life touched.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Big stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Utensils, value: 2800000, label: "Total Meals Served", suffix: "+", color: "text-primary-600 bg-primary-50" },
              { icon: Users, value: 1200, label: "Active Volunteers", suffix: "+", color: "text-amber-600 bg-amber-50" },
              { icon: Award, value: 48, label: "NGO Partners", suffix: "", color: "text-blue-600 bg-blue-50" },
              { icon: Leaf, value: 340, label: "Tonnes Rescued", suffix: "T+", color: "text-emerald-600 bg-emerald-50" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-8 rounded-3xl border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <div className={`w-14 h-14 ${s.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <s.icon className="w-7 h-7" />
                </div>
                <div className="font-display text-3xl md:text-4xl font-bold text-dark mb-2">
                  <AnimatedCounter end={s.value} suffix={s.suffix} />
                </div>
                <div className="text-slate-500 text-sm font-medium">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chart */}
      <section className="py-20 mesh-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionTitle
              tag="Growth Story"
              title="Meals Served"
              highlight="Month by Month"
              subtitle="Steady, sustained growth powered by your generosity and our volunteer network."
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100"
          >
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={impactData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="mealsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#16a34a" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f1" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} />
                <YAxis tickFormatter={(v) => `${(v/1000).toFixed(0)}K`} tick={{ fontSize: 12, fill: "#94a3b8" }} />
                <Tooltip
                  formatter={(value: unknown) => { const n = typeof value === "number" ? value : 0; return [`${n.toLocaleString("en-IN")} meals`, "Meals Served"]; }}
                  contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 40px rgba(0,0,0,0.1)" }}
                />
                <Area type="monotone" dataKey="meals" stroke="#16a34a" strokeWidth={3} fill="url(#mealsGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase text-primary-600 bg-primary-50 rounded-full mb-4 border border-primary-100">
                Our Mission
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-dark leading-tight mb-6">
                A World Where No Meal Is Wasted,
                <span className="gradient-text"> No Person Hungry</span>
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-6">
                India wastes 40% of its food while 195 million people go hungry. FoodBridge exists to close this gap — not through charity alone, but through a sustainable ecosystem connecting donors, restaurants, farmers, NGOs, and communities.
              </p>
              <p className="text-slate-500 leading-relaxed">
                We believe hunger is not inevitable — it is a logistics problem. And we have built the infrastructure to solve it, one meal at a time.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="grid grid-cols-2 gap-4">
                {teamValues.map((v, i) => (
                  <div key={i} className="bg-slate-50 rounded-2xl p-5">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center mb-3">
                      <v.icon className="w-5 h-5 text-primary-700" />
                    </div>
                    <h4 className="font-semibold text-dark text-sm mb-1">{v.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 mesh-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <SectionTitle
              tag="Our Journey"
              title="From 3 Volunteers"
              highlight="to a Movement"
              subtitle="Every great movement has a starting point. Here is ours."
            />
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-100 -translate-x-px" />
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex gap-6 md:gap-0 mb-10 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-5 h-5 bg-primary-600 rounded-full border-4 border-white shadow-lg z-10" />
                {/* Content */}
                <div className={`ml-20 md:ml-0 md:w-5/12 ${i % 2 === 0 ? "md:pr-12" : "md:pl-12 md:ml-auto"}`}>
                  <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                    <div className="text-xs font-bold text-primary-600 mb-1">{m.year}</div>
                    <div className="font-semibold text-dark mb-1">{m.title}</div>
                    <div className="text-sm text-slate-500">{m.desc}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SDGs */}
      <section className="py-16 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="font-display text-2xl font-bold text-white mb-2">Aligned with Global Goals</h3>
          <p className="text-slate-400 text-sm mb-8">FoodBridge contributes to these UN Sustainable Development Goals</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {sdgs.map((s) => (
              <div key={s.num} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-5 py-3">
                <span className="text-2xl font-display font-bold text-primary-400">SDG {s.num}</span>
                <span className="text-white/70 text-sm">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer stories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionTitle
              tag="Human Stories"
              title="The People Who"
              highlight="Make It Real"
              subtitle="Behind every statistic is a human being. Meet the volunteers and communities at the heart of FoodBridge."
            />
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.slice(0, 2).map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 rounded-3xl p-8 flex gap-6"
              >
                <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-2xl object-cover shrink-0" />
                <div>
                  <p className="text-slate-600 italic leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                  <div className="font-semibold text-dark">{t.name}</div>
                  <div className="text-xs text-slate-400">{t.role} · {t.location}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
