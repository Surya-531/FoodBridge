"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Shield, RefreshCw, Check, User, Mail, CreditCard, Calendar, Lock } from "lucide-react";

const presets = [250, 500, 1000, 2000, 5000, 10000];

const impactMap: Record<number, string> = {
  250: "feeds 2 children for a week",
  500: "feeds a family for 3 days",
  1000: "rescues 10kg of surplus food",
  2000: "supports 1 volunteer for a month",
  5000: "funds a community kitchen for a day",
  10000: "deploys emergency food kits to 50 families",
};

function getImpact(amount: number): string {
  const thresholds = Object.keys(impactMap).map(Number).sort((a, b) => b - a);
  for (const t of thresholds) {
    if (amount >= t) return impactMap[t];
  }
  return "helps us keep fighting hunger";
}

export default function DonationForm() {
  const [amount, setAmount] = useState(1000);
  const [custom, setCustom] = useState("");
  const [type, setType] = useState<"one-time" | "monthly">("one-time");
  const [step, setStep] = useState<"amount" | "details" | "success">("amount");
  const [form, setForm] = useState({ name: "", email: "", card: "", expiry: "", cvv: "" });

  const displayAmount = custom ? Number(custom) || 0 : amount;
  const impact = getImpact(displayAmount);

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    setStep("success");
  };

  if (step === "success") {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center py-16 px-8"
      >
        <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-10 h-10 text-primary-600" />
        </div>
        <h3 className="font-display text-3xl font-bold text-dark mb-3">Thank You!</h3>
        <p className="text-slate-500 mb-2">Your donation of</p>
        <p className="text-4xl font-bold text-primary-600 mb-4">₹{displayAmount.toLocaleString("en-IN")}</p>
        <p className="text-slate-600 mb-8">will {impact}. You will receive a confirmation email shortly.</p>
        <div className="inline-block px-4 py-2 bg-primary-50 rounded-xl text-primary-700 text-sm font-medium">
          80G Tax Exemption Certificate will be emailed to you
        </div>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Toggle */}
      <div className="flex gap-2 p-1 bg-slate-100 rounded-full mb-8">
        {(["one-time", "monthly"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`flex-1 py-2.5 px-4 rounded-full text-sm font-semibold transition-all ${
              type === t ? "bg-white text-dark shadow-sm" : "text-slate-500"
            }`}
          >
            {t === "one-time" ? "Give Once" : "Give Monthly"}
          </button>
        ))}
      </div>

      {/* Amount selection */}
      <AnimatePresence mode="wait">
        {step === "amount" && (
          <motion.div key="amount" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p className="text-sm font-medium text-slate-600 mb-3">Choose Amount</p>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {presets.map((p) => (
                <button
                  key={p}
                  onClick={() => { setAmount(p); setCustom(""); }}
                  className={`py-3 rounded-2xl text-sm font-semibold transition-all ${
                    amount === p && !custom
                      ? "bg-primary-600 text-white shadow-lg shadow-primary-200"
                      : "bg-slate-50 text-slate-700 hover:bg-primary-50 hover:text-primary-700"
                  }`}
                >
                  ₹{p.toLocaleString("en-IN")}
                </button>
              ))}
            </div>

            <input
              type="number"
              placeholder="Enter custom amount (₹)"
              value={custom}
              onChange={(e) => { setCustom(e.target.value); }}
              className="w-full border-2 border-slate-200 focus:border-primary-500 rounded-2xl px-4 py-3 text-sm outline-none transition-colors mb-6"
            />

            {/* Impact preview */}
            <motion.div
              key={displayAmount}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-primary-50 border border-primary-100 rounded-2xl p-5 mb-8"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shrink-0">
                  <Heart className="w-5 h-5 text-white fill-white" />
                </div>
                <div>
                  <div className="text-lg font-bold text-dark mb-0.5">
                    ₹{displayAmount.toLocaleString("en-IN")}{type === "monthly" ? "/month" : ""}
                  </div>
                  <div className="text-sm text-primary-700 font-medium">{impact}</div>
                  {type === "monthly" && (
                    <div className="text-xs text-slate-500 mt-1">
                      That is ₹{(displayAmount * 12).toLocaleString("en-IN")} impact per year!
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            <button
              onClick={() => setStep("details")}
              disabled={displayAmount < 10}
              className="w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white py-4 rounded-full font-bold text-base transition-all hover:shadow-xl hover:shadow-primary-200 hover:-translate-y-0.5"
            >
              Continue to Payment →
            </button>
          </motion.div>
        )}

        {step === "details" && (
          <motion.div key="details" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-dark">Payment Details</h3>
              <button onClick={() => setStep("amount")} className="text-sm text-primary-600 hover:underline">← Change amount</button>
            </div>

            <div className="bg-primary-50 rounded-2xl p-4 mb-6 flex items-center justify-between">
              <span className="text-sm text-slate-600">Donating</span>
              <span className="font-bold text-primary-700 text-lg">₹{displayAmount.toLocaleString("en-IN")}{type === "monthly" ? "/mo" : ""}</span>
            </div>

            <div className="space-y-4 mb-6">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border-2 border-slate-200 focus:border-primary-500 rounded-2xl pl-11 pr-4 py-3 text-sm outline-none transition-colors"
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  placeholder="Email Address"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border-2 border-slate-200 focus:border-primary-500 rounded-2xl pl-11 pr-4 py-3 text-sm outline-none transition-colors"
                />
              </div>
              <div className="relative">
                <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  placeholder="Card Number"
                  value={form.card}
                  maxLength={19}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, "").substring(0, 16);
                    setForm({ ...form, card: v.replace(/(.{4})/g, "$1 ").trim() });
                  }}
                  className="w-full border-2 border-slate-200 focus:border-primary-500 rounded-2xl pl-11 pr-4 py-3 text-sm outline-none transition-colors"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    placeholder="MM / YY"
                    value={form.expiry}
                    onChange={(e) => setForm({ ...form, expiry: e.target.value })}
                    className="w-full border-2 border-slate-200 focus:border-primary-500 rounded-2xl pl-11 pr-4 py-3 text-sm outline-none transition-colors"
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    placeholder="CVV"
                    value={form.cvv}
                    maxLength={3}
                    onChange={(e) => setForm({ ...form, cvv: e.target.value })}
                    className="w-full border-2 border-slate-200 focus:border-primary-500 rounded-2xl pl-11 pr-4 py-3 text-sm outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-4 text-xs text-slate-400 mb-6">
              <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-green-500" /> SSL Secured</span>
              <span className="flex items-center gap-1"><RefreshCw className="w-3.5 h-3.5 text-green-500" /> FCRA Compliant</span>
              <span className="flex items-center gap-1"><Check className="w-3.5 h-3.5 text-green-500" /> 80G Certificate</span>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 rounded-full font-bold text-base transition-all hover:shadow-xl hover:shadow-primary-200 hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <Heart className="w-5 h-5 fill-white" />
              Complete Donation — ₹{displayAmount.toLocaleString("en-IN")}{type === "monthly" ? "/mo" : ""}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
