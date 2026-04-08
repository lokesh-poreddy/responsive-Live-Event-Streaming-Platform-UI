# 🎙️ StreamVault — Live Event Streaming Platform UI

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0055?logo=framer&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

**A production-grade, responsive Live Event Streaming Platform UI built with modern web technologies.**

[🚀 Live Demo](https://responsive-live-event-streaming-platform-ui.vercel.app) · [📦 Repository](https://github.com/lokesh-poreddy/responsive-Live-Event-Streaming-Platform-UI)

</div>

---

## 📋 Project Overview

StreamVault is a fully responsive, feature-rich **Live Event Streaming Platform UI** built as a frontend assignment for VickyBytes. It showcases professional-grade UI/UX design with pixel-perfect responsiveness across all devices, smooth animations, and production-quality code architecture.

The platform features **two core pages**:

1. **Event Listing Page** — A visually stunning landing page with event cards, search, filters, and live-event indicators
2. **Event Streaming Page** — A fully interactive streaming experience with video player, real-time simulated chat, and event details

> ⚠️ **No backend required** — All data is local, chat is simulated, and likes persist via `localStorage`.

---

## ✨ Key Features

### 🏠 Part 1 — Event Listing Page (Landing)

| Feature | Description |
|---------|-------------|
| **Event Cards** | 15 rich cards with image, title, ❤️ like toggle, 🔗 share, live badge, category, host, date/time, viewer count, and tags |
| **Grid Layout** | Responsive grid: 1 col (mobile) → 2 col (tablet) → 3 col (laptop) → 4 col (desktop) |
| **Search Bar** | Debounced (250ms) search filtering across title, host, category, and tags |
| **Filter Bar** | Category filter pills (All, Tech, Music, Gaming, Education, Sports, Art) with animated active indicator and counts |
| **Live Only Filter** | Toggle button to show only live events |
| **Hero Section** | Animated hero with live event counter, headline, and stats |
| **Particle Background** | Canvas-based particle animation with connection lines |
| **Skeleton Loading** | Shimmer loading skeleton cards |
| **Empty State** | Graceful empty state when no results match |
| **Persisted Likes** | Like state saved to `localStorage` — persists across sessions |

### 🎬 Part 2 — Event Streaming Page

| Feature | Description |
|---------|-------------|
| **Video Player** | Large responsive YouTube iframe embed with auto-play (muted), skeleton loader, and live indicator |
| **Live Chat** | Real-time simulated chat panel with bot messages every 3–7 seconds, auto-scroll, user messaging, character limit (200), and typing indicator |
| **Chat Layout** | Side panel on desktop (lg+), stacked below video on mobile/tablet |
| **Description** | Rich event description section with metadata grid (date, duration, viewers) |
| **Tags** | Interactive tag badges with hover effects |
| **Action Buttons** | Like, Share, Subscribe with animated state transitions |
| **Related Events** | "More in this category" section with event cards |
| **Breadcrumb** | Navigation breadcrumb with back button |
| **Dynamic Routing** | Next.js App Router dynamic route `/event/[id]` |
| **404 Handling** | Custom animated 404 page for invalid event IDs |

### 🎨 Design & UX

- **Dark theme** with deep navy/indigo color palette
- **Glassmorphism** effects on nav bar and overlays
- **Framer Motion** animations throughout (page transitions, hover effects, spring animations)
- **Three custom fonts**: Syne (display), DM Sans (body), JetBrains Mono (mono)
- **Custom scrollbar** styling
- **Micro-animations** on buttons, cards, filters, and messages
- **Responsive** at every breakpoint (mobile, tablet, desktop, ultrawide)

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 14.2 | React framework with App Router |
| **React** | 18.3 | UI rendering library |
| **TypeScript** | 5.4 | Type-safe development |
| **Tailwind CSS** | 3.4 | Utility-first CSS framework |
| **Framer Motion** | 11.2 | Animation library |
| **Lucide React** | 0.395 | Icon set |
| **clsx** | 2.1 | Conditional CSS classes |
| **date-fns** | 3.6 | Date formatting |

---

## 🗂️ Project Structure

```
live-stream-platform/
├── app/
│   ├── layout.tsx              # Root layout, fonts, SEO metadata
│   ├── page.tsx                # 🏠 Landing page with event grid
│   ├── not-found.tsx           # 🚫 Custom 404 page
│   └── event/
│       └── [id]/
│           └── page.tsx        # 🎬 Event streaming page
├── components/
│   ├── Navbar.tsx              # Header: logo, nav, dark mode, live count
│   ├── SearchBar.tsx           # Debounced search input with clear button
│   ├── FilterBar.tsx           # Animated category filter pills
│   ├── EventCard.tsx           # Event card: image, like, share, view
│   ├── VideoPlayer.tsx         # YouTube iframe with live indicator
│   ├── ChatBox.tsx             # Full chat: bot simulation + user input
│   ├── Message.tsx             # Individual chat bubble component
│   ├── ParticleBackground.tsx  # Canvas-based particle animation
│   └── SkeletonCard.tsx        # Loading skeleton placeholder
├── data/
│   └── events.ts               # 15 events with full TypeScript types
├── hooks/
│   └── useLocalStorage.ts      # Custom hooks: localStorage, debounce,
│                                #   liked events, auto-scroll, viewer count
├── styles/
│   └── globals.css             # Tailwind config, custom components, fonts
├── public/                     # Static assets
├── next.config.js              # Next.js configuration
├── tailwind.config.ts          # Tailwind theme extensions
├── tsconfig.json               # TypeScript configuration
├── postcss.config.js           # PostCSS plugins
└── package.json                # Dependencies and scripts
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/lokesh-poreddy/responsive-Live-Event-Streaming-Platform-UI.git

# 2. Navigate to project directory
cd responsive-Live-Event-Streaming-Platform-UI

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev

# 5. Open in browser
open http://localhost:3000
```

### Build for Production

```bash
npm run build
npm run start
```

---

## 🌐 Deployment

The app is deployed on **Vercel**:

🔗 **Live URL**: [https://responsive-live-event-streaming-platform-ui.vercel.app](https://responsive-live-event-streaming-platform-ui.vercel.app)

### Deploy Your Own

```bash
# Option 1: Vercel CLI
npm i -g vercel
vercel --prod

# Option 2: Push to GitHub → Connect via vercel.com/import
```

---

## 📱 Responsive Design

The UI is fully responsive with optimized layouts for:

| Device | Breakpoint | Grid Columns | Chat Layout |
|--------|-----------|--------------|-------------|
| Mobile | < 640px | 1 | Below video |
| Tablet | 640px – 1024px | 2 | Below video |
| Laptop | 1024px – 1280px | 3 | Side panel |
| Desktop | > 1280px | 4 | Sticky side panel |

---

## ⚡ Performance Optimizations

- `React.memo` on all heavy components (EventCard, ChatBox, Message, etc.)
- `useCallback` for all event handlers to prevent unnecessary re-renders
- `useMemo` for filtering logic and computed values
- Dynamic imports for canvas component (`ssr: false`)
- Lazy image loading with `loading="lazy"`
- Debounced search input (250ms delay)
- Optimized particle background with adaptive particle count

---

## ♿ Accessibility

- `aria-label` on all interactive elements
- `aria-pressed` on toggle buttons (like, filter)
- `aria-live="polite"` on chat log for screen readers
- Keyboard-navigable with visible focus rings
- Semantic HTML5 elements
- Alt text on all images

---

## 📝 Notes

- **No backend / APIs** — fully frontend-only assignment
- All event data is in `/data/events.ts` (15 events, 6 categories)
- YouTube embeds use `autoplay=1&mute=1` (required by browser policy)
- Chat is simulated locally — no WebSocket needed
- Theme toggle and likes persist via `localStorage`
- No shadcn UI used (as per assignment rules)

---

## 👨‍💻 Author

**Lokesh Poreddy**

---

*Built with ❤️ using Next.js, TypeScript, and Tailwind CSS. Production-ready and impressive on every device.*
