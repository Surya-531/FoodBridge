"use client";
import { Utensils, Users, Building2, Leaf } from "lucide-react";
import ImpactCard from "@/components/cards/ImpactCard";
import SectionTitle from "@/components/shared/SectionTitle";

const stats = [
  { icon: Utensils, value: 2800000, label: "Meals Served", suffix: "+", color: "primary" },
  { icon: Users, value: 1200, label: "Volunteer Heroes", suffix: "+", color: "amber" },
  { icon: Building2, value: 48, label: "NGO Partners", suffix: "", color: "blue" },
  { icon: Leaf, value: 340, label: "Tonnes of Food Rescued", suffix: "T+", color: "rose" },
];

export default function ImpactMetrics() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <SectionTitle
            tag="Our Impact"
            title="Numbers That"
            highlight="Tell the Story"
            subtitle="Every meal rescued, every child fed, every community strengthened — counted and celebrated."
          />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <ImpactCard key={s.label} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
