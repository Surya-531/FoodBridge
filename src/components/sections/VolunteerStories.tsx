import SectionTitle from "@/components/shared/SectionTitle";
import { volunteerStories } from "@/data/stats";
import Link from "next/link";
import { Clock, Utensils } from "lucide-react";

export default function VolunteerStories() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          tag="Volunteers"
          title="People Who Make"
          highlight="It Happen"
          subtitle="Every meal delivered has a face behind it. Meet some of our incredible volunteers."
        />

        <div className="mt-14 grid md:grid-cols-3 gap-8">
          {volunteerStories.map((v, i) => (
            <div
              key={i}
              className="group bg-white rounded-3xl border border-slate-100 shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-300 overflow-hidden"
            >
              <div className="relative h-48 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={v.image}
                  alt={v.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-display text-xl">{v.name}</p>
                  <p className="text-white/70 text-sm">{v.profession}</p>
                </div>
              </div>

              <div className="p-6">
                <p className="text-slate-500 text-sm leading-relaxed mb-5">
                  &ldquo;{v.story}&rdquo;
                </p>
                <div className="flex gap-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4 text-primary-500" />
                    <span>
                      <strong className="text-dark">{v.hours}</strong> hours
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Utensils className="w-4 h-4 text-primary-500" />
                    <span>
                      <strong className="text-dark">
                        {v.meals.toLocaleString()}
                      </strong>{" "}
                      meals
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/donate"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-50 hover:bg-primary-100 text-primary-700 rounded-xl font-semibold transition-colors border border-primary-100"
          >
            <Clock className="w-4 h-4" />
            Join as a Volunteer
          </Link>
        </div>
      </div>
    </section>
  );
}
