# 🍃 FoodBridge — Rescue Food. Feed Lives. Build Hope.

> A modern nonprofit platform connecting donors, restaurants, NGOs, and communities to fight hunger across India.

![FoodBridge](https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1200&q=80)

## 🌟 Overview

FoodBridge is a premium NGO platform built for a hackathon, designed to feel like a real, production-grade nonprofit. It connects:
- 🍽️ **Restaurants** donating surplus food
- 🌾 **Farmers** rescuing crop surplus
- 🤝 **NGOs & Volunteers** distributing food
- 💚 **Communities** receiving support

## ✨ Features

- **Stunning Hero** — Animated counters, floating cards, trust indicators
- **Programs Discovery** — Search, category filters, animated cards with progress bars
- **Program Detail Pages** — Storytelling, gallery, timeline, impact stats, donation CTA
- **Donation Experience** — Amount presets, real-time impact preview, payment UI, success flow
- **Impact Page** — Charts (Recharts), timeline, mission, volunteer stories
- **Scroll Progress Bar** — Premium UX feel
- **Mobile Responsive** — Fully tested across breakpoints
- **Framer Motion Animations** — Smooth page and scroll animations

## 🛠️ Tech Stack

| Tech | Purpose |
|------|---------|
| Next.js 15 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| Recharts | Data charts |

## 📁 Pages

| Route | Description |
|-------|------------|
| `/` | Home — Hero, stats, programs, testimonials, CTA |
| `/programs` | Programs listing with search and filters |
| `/programs/[id]` | Individual program detail page |
| `/donate` | Full donation flow with impact preview |
| `/impact` | Impact report with charts and mission |

## 🚀 Setup

```bash
# Clone and install
git clone https://github.com/yourusername/foodbridge
cd foodbridge
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## 📊 Impact Numbers (Demo Data)

- **2.8M+ meals** served across India
- **1,200+ volunteers** active
- **48 NGO partners** nationwide
- **340 tonnes** of food rescued

## 🎨 Design Decisions

- **Playfair Display** for headings — emotional, trustworthy
- **DM Sans** for body — clean, modern
- **Primary green** (#16a34a) — nature, growth, hope
- **Accent amber** (#f59e0b) — warmth, energy
- **Glassmorphism** for navbar and floating cards
- **Gradient mesh backgrounds** — premium NGO feel

## 🚢 Deployment

Deploy instantly on Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## 📈 Future Scope

- [ ] Real payment gateway (Razorpay)
- [ ] Volunteer signup and dashboard
- [ ] Restaurant partner app
- [ ] Live impact tracking API
- [ ] Multi-language support (Tamil, Hindi)
- [ ] Admin dashboard for NGOs

---

Made with 💚 to fight hunger in India | FoodBridge 2024
