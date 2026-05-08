import { Heart, Shield, Award, Users, Globe } from "lucide-react";
import DonationForm from "@/components/donation/DonationForm";

export default function DonatePage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 -left-32 w-72 h-72 bg-white/5 rounded-full blob" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-400/10 rounded-full blob" style={{animationDelay:"2s"}} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white/90 text-sm font-medium mb-8">
            <Heart className="w-4 h-4 fill-white/60" />
            100% of your donation reaches those in need
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Make Today
            <br />
            <span className="text-primary-300 italic">Someone&apos;s Best Day</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Your donation today creates real, measurable impact. See exactly where every rupee goes.
          </p>
        </div>
      </section>

      {/* Main */}
      <section className="py-20 mesh-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50">
                <h2 className="font-display text-3xl font-bold text-dark mb-2">Choose Your Impact</h2>
                <p className="text-slate-500 mb-8">Every amount makes a difference. See your impact in real-time.</p>
                <DonationForm />
              </div>
            </div>

            {/* Right panel */}
            <div className="lg:col-span-2 space-y-6">
              {/* Why donate */}
              <div className="bg-white rounded-3xl p-6 border border-slate-100">
                <h3 className="font-display text-xl font-bold text-dark mb-5">Why FoodBridge?</h3>
                <div className="space-y-4">
                  {[
                    { icon: Shield, title: "Fully Transparent", desc: "Monthly impact reports. Every rupee tracked." },
                    { icon: Award, title: "FCRA & 80G Registered", desc: "All donations are tax-deductible." },
                    { icon: Users, title: "Community Powered", desc: "1,200+ verified volunteers deliver aid." },
                    { icon: Globe, title: "Pan-India Reach", desc: "Active in 8 states and growing." },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-dark text-sm">{item.title}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Impact breakdown */}
              <div className="bg-primary-600 rounded-3xl p-6 text-white">
                <h3 className="font-display text-xl font-bold mb-5">Your ₹ At Work</h3>
                <div className="space-y-3">
                  {[
                    { amount: "₹250", impact: "2 children fed for a week" },
                    { amount: "₹500", impact: "A family fed for 3 days" },
                    { amount: "₹1,000", impact: "10kg surplus food rescued" },
                    { amount: "₹5,000", impact: "Community kitchen for a day" },
                    { amount: "₹10,000", impact: "Emergency kits for 50 families" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start justify-between gap-4 py-2 border-b border-white/10 last:border-0">
                      <span className="font-bold text-primary-200">{item.amount}</span>
                      <span className="text-white/80 text-sm text-right">{item.impact}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent donors */}
              <div className="bg-white rounded-3xl p-6 border border-slate-100">
                <h3 className="font-semibold text-dark mb-4">Recent Donors</h3>
                <div className="space-y-3">
                  {[
                    { name: "Priya M.", amount: "₹1,000", time: "2 min ago" },
                    { name: "Anonymous", amount: "₹5,000", time: "15 min ago" },
                    { name: "Rajan K.", amount: "₹500", time: "1 hr ago" },
                    { name: "Sneha P.", amount: "₹2,000/mo", time: "2 hrs ago" },
                  ].map((d, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-xs font-bold text-primary-700">
                          {d.name[0]}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-dark">{d.name}</div>
                          <div className="text-xs text-slate-400">{d.time}</div>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-primary-600">{d.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
