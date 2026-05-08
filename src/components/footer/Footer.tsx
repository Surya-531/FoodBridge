"use client";
import Link from "next/link";
import { Leaf, Heart, Mail, Phone, MapPin, Share2, Globe, Rss } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl">
                Food<span className="text-primary-400">Bridge</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Turning excess food into hope. Connecting donors, restaurants, NGOs, and communities to fight hunger together.
            </p>
            <div className="flex gap-3">
              {[Share2, Globe, Rss].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-white/5 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-semibold text-white mb-5">Programs</h4>
            <ul className="space-y-3">
              {["School Meals", "Community Kitchens", "Farmer Connect", "Disaster Relief", "Women & Children"].map((item) => (
                <li key={item}>
                  <Link href="/programs" className="text-sm text-slate-400 hover:text-primary-400 transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-5">Company</h4>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/impact" },
                { label: "Impact Report", href: "/impact" },
                { label: "Volunteer", href: "/donate" },
                { label: "Partner With Us", href: "/donate" },
                { label: "Press & Media", href: "#" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm text-slate-400 hover:text-primary-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-primary-400 mt-0.5 shrink-0" />
                12 Anna Salai, Chennai, Tamil Nadu 600002
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Mail className="w-4 h-4 text-primary-400 shrink-0" />
                hello@foodbridge.org
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone className="w-4 h-4 text-primary-400 shrink-0" />
                +91 98400 00000
              </li>
            </ul>
            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-xs text-slate-500 mb-3">Subscribe for updates</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary-500 transition-colors"
                />
                <button className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © 2024 FoodBridge. FCRA Registration No. 123456789.
          </p>
          <p className="text-slate-500 text-sm flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" /> to fight hunger in India
          </p>
        </div>
      </div>
    </footer>
  );
}
