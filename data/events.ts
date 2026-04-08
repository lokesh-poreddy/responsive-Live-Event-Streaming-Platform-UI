export type Category = "Tech" | "Music" | "Gaming" | "Education" | "Sports" | "Art";

export interface Event {
  id: string;
  title: string;
  image: string;
  category: Category;
  date: string;
  videoUrl: string;
  description: string;
  host: string;
  viewers: number;
  isLive: boolean;
  duration: string;
  tags: string[];
}

export const events: Event[] = [
  {
    id: "1",
    title: "Next.js 15 — What's New & Migration Guide",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    category: "Tech",
    date: "2025-06-15T18:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "Join us for an in-depth exploration of Next.js 15's most exciting features. We'll cover the new App Router improvements, Turbopack graduation, React 19 compatibility, and server actions stability. This session is perfect for developers looking to migrate existing projects or start fresh with the latest tooling. Our senior engineers will walk through real-world code examples, performance benchmarks, and live Q&A. Whether you're building a SaaS product, an e-commerce platform, or an internal tool, this talk will give you actionable insights to upgrade your stack today.",
    host: "Sarah Chen",
    viewers: 4821,
    isLive: true,
    duration: "2h 30m",
    tags: ["Next.js", "React", "TypeScript", "Performance"],
  },
  {
    id: "2",
    title: "Synthwave Live Session — Neon City Nights",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80",
    category: "Music",
    date: "2025-06-14T21:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "Dive into a two-hour synthwave live performance featuring original tracks and iconic covers reimagined through modern production techniques. Our artist lineup includes three acclaimed synthwave producers who'll perform live, discuss their workflow, and answer audience questions. Expect lush analog synths, pulsing bass lines, and visuals that take you straight to a neon-soaked cyberpunk cityscape. This is more than a concert — it's a full audiovisual experience broadcast in 4K. Tune in and lose yourself in the groove.",
    host: "DJ Volkov",
    viewers: 12340,
    isLive: true,
    duration: "2h 00m",
    tags: ["Synthwave", "Electronic", "Live Music", "Retro"],
  },
  {
    id: "3",
    title: "World Championship Finals — Valorant 2025",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    category: "Gaming",
    date: "2025-06-13T16:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "The most anticipated esports event of the year is here. Sixteen of the world's best Valorant teams clash in a single-elimination bracket for the 2025 World Championship title. Witness peak tactical gameplay, explosive clutch rounds, and the raw emotion of elite competition. Our broadcast team features two former pro players providing expert commentary, real-time stat overlays, and post-match analysis. Don't miss a single shot — live coverage runs across all three days, from group stage to grand finals.",
    host: "EsportsArena",
    viewers: 87500,
    isLive: true,
    duration: "6h 00m",
    tags: ["Valorant", "Esports", "FPS", "Championship"],
  },
  {
    id: "4",
    title: "Machine Learning Fundamentals — Zero to Hero",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
    category: "Education",
    date: "2025-06-12T14:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "This comprehensive bootcamp-style course covers everything from linear regression to deep learning with PyTorch. Designed for developers with basic Python knowledge, you'll build five real projects across the course: a spam classifier, an image recognition model, a recommendation engine, a sentiment analyzer, and a generative model. Each module includes hands-on coding exercises, quiz checkpoints, and downloadable Jupyter notebooks. By the end, you'll have a robust ML portfolio and the confidence to tackle real-world data science challenges.",
    host: "Prof. Amir Patel",
    viewers: 3200,
    isLive: false,
    duration: "8h 45m",
    tags: ["ML", "Python", "Deep Learning", "AI"],
  },
  {
    id: "5",
    title: "Figma to Code — Design Systems at Scale",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80",
    category: "Tech",
    date: "2025-06-11T17:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "Learn how to build a production-ready design system that bridges the gap between Figma and your React codebase. We'll start with token-first design, then move through component architecture, Storybook integration, automated testing, and CI/CD publishing to npm. You'll walk away with a fully working design system repo, an automated visual regression test suite, and a documentation site. This talk is aimed at designers who code and frontend engineers who care deeply about UI consistency and maintainability.",
    host: "Mia Torres",
    viewers: 2150,
    isLive: false,
    duration: "3h 15m",
    tags: ["Figma", "Design Systems", "React", "Storybook"],
  },
  {
    id: "6",
    title: "Jazz Under the Stars — Summer Live Set",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
    category: "Music",
    date: "2025-06-10T20:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "A breathtaking outdoor jazz concert filmed live at the Riverside Amphitheater. Featuring a 12-piece jazz ensemble led by Grammy-nominated pianist Marcus Reeves, this performance spans classic bebop standards, original compositions, and breathtaking improvisational moments. The show was recorded at golden hour with three 4K cameras and a 32-track live mix by renowned audio engineer Clara Novak. This is jazz at its most authentic — raw, human, and deeply moving. Perfect for a relaxed evening with headphones.",
    host: "Marcus Reeves",
    viewers: 5670,
    isLive: false,
    duration: "1h 50m",
    tags: ["Jazz", "Live", "Acoustic", "Chill"],
  },
  {
    id: "7",
    title: "Rust for Systems Engineers — Production Patterns",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    category: "Tech",
    date: "2025-06-09T15:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "Move beyond tutorials and into real Rust engineering. This session covers async runtimes (Tokio), error handling patterns, memory layout optimization, unsafe blocks best practices, and building production-grade CLI tools. We'll analyze performance profiles, debug memory issues with Valgrind, and walk through a full async HTTP server implementation from scratch. Intended for mid-to-senior engineers who want to write idiomatic, performant Rust code that ships to production with confidence.",
    host: "Elena Kostova",
    viewers: 1890,
    isLive: false,
    duration: "4h 00m",
    tags: ["Rust", "Systems", "Performance", "Async"],
  },
  {
    id: "8",
    title: "Speedrun Marathon — Classic Games 2025",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80",
    category: "Gaming",
    date: "2025-06-08T12:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "Thirty-six hours of uninterrupted speedrunning across 24 classic and modern games — all for charity. This annual marathon features world record holders and community legends competing in categories from Any% to 100%, with live commentary explaining every skip, glitch, and optimized route. Prizes go directly to the Games for Education fund. Tune in for any stretch of this marathon and prepare to be amazed at what human beings can do when they dedicate years to mastering a single game.",
    host: "SpeedrunHub",
    viewers: 34200,
    isLive: true,
    duration: "36h 00m",
    tags: ["Speedrun", "Charity", "Retro", "Marathon"],
  },
  {
    id: "9",
    title: "Philosophy of Mind — Consciousness & AI",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    category: "Education",
    date: "2025-06-07T19:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "Is consciousness computable? Can a sufficiently complex AI ever be truly sentient, or is that fundamentally a biological property? In this riveting lecture series, Dr. Nadia Osei walks through the hard problem of consciousness, functionalism, qualia, and the Chinese Room argument — then confronts them against modern large language models. Students and enthusiasts of philosophy, neuroscience, and AI theory will find this conversation both challenging and deeply rewarding. Three-part series, two hours per session.",
    host: "Dr. Nadia Osei",
    viewers: 6200,
    isLive: false,
    duration: "2h 10m",
    tags: ["Philosophy", "AI", "Consciousness", "Science"],
  },
  {
    id: "10",
    title: "Indie Game Dev — Building a Roguelike in Godot",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80",
    category: "Gaming",
    date: "2025-06-06T18:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "Follow along as we build a complete roguelike dungeon crawler from scratch using Godot 4. This workshop-style stream covers procedural dungeon generation, turn-based combat, item and stat systems, enemy AI, and pixel art rendering. We'll use GDScript for rapid iteration and cover the fundamentals of game feel, juice, and feedback loops that make players keep coming back. Source code is released on GitHub. Ideal for hobbyist developers and students entering game jams for the first time.",
    host: "PixelForge Studio",
    viewers: 8100,
    isLive: false,
    duration: "5h 30m",
    tags: ["Godot", "Indie", "Roguelike", "GDScript"],
  },
  {
    id: "11",
    title: "Cloud Architecture — AWS Cost Optimization",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    category: "Tech",
    date: "2025-06-05T16:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "Running AWS at scale is expensive — unless you know the tricks. In this workshop, a certified AWS architect guides you through right-sizing EC2 instances, leveraging Spot Instances for stateless workloads, migrating to Graviton3 processors, S3 Intelligent-Tiering, RDS Proxy, and CloudFront caching strategies. We'll audit a real customer account (anonymized) and show a 40% cost reduction in real-time. Whether you're a startup burning runway or an enterprise optimizing margin, this talk pays for itself within a week of implementation.",
    host: "Jordan Blake",
    viewers: 2930,
    isLive: false,
    duration: "3h 00m",
    tags: ["AWS", "Cloud", "DevOps", "Cost"],
  },
  {
    id: "12",
    title: "Lo-fi Beats — 24/7 Study & Focus Radio",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80",
    category: "Music",
    date: "2025-06-04T00:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "The internet's most beloved study companion — now live 24/7 with fresh mixes curated every six hours by a rotating team of producers from around the world. From dusty jazz samples to Bossa Nova-infused lo-fi, every set is hand-crafted to keep you in a focused flow state. We partner with visual artists to deliver new animated backgrounds every week. No ads during the music. Chat with thousands of fellow students, night owls, and creators from 90+ countries who make this community feel like home.",
    host: "ChillWaves Studio",
    viewers: 52000,
    isLive: true,
    duration: "24/7",
    tags: ["Lo-fi", "Study", "Chill", "Focus"],
  },
  {
    id: "13",
    title: "Photography Masterclass — Light & Shadow",
    image: "https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?w=800&q=80",
    category: "Art",
    date: "2025-06-03T14:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "Master the art of light in photography. This masterclass starts with understanding the physics of light, then moves into practical studio setups, golden-hour outdoor shooting, and post-processing in Lightroom and Capture One. Our instructor, an award-winning editorial photographer published in National Geographic and TIME, shares his complete shooting workflow from client brief to final delivery. We cover portrait, landscape, product, and documentary genres. Aspiring pros and serious hobbyists will find transformative guidance throughout.",
    host: "Lucas Hoffmann",
    viewers: 4100,
    isLive: false,
    duration: "4h 20m",
    tags: ["Photography", "Lightroom", "Art", "Creative"],
  },
  {
    id: "14",
    title: "TypeScript Deep Dive — Advanced Patterns 2025",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80",
    category: "Tech",
    date: "2025-06-02T17:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "Go beyond the basics. This advanced TypeScript workshop covers conditional types, mapped types, template literal types, variadic tuple types, infer keyword mastery, type predicates, and building truly type-safe utility libraries. We'll build a type-safe ORM query builder, a runtime validator from TypeScript types, and a typed event emitter from scratch. The session is dense, code-heavy, and targeted at TypeScript engineers who want to write libraries and frameworks, not just applications.",
    host: "Kai Nakamura",
    viewers: 3780,
    isLive: false,
    duration: "3h 45m",
    tags: ["TypeScript", "Generics", "Types", "Advanced"],
  },
  {
    id: "15",
    title: "Art of Generative Design — Creative Coding Live",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80",
    category: "Art",
    date: "2025-06-01T20:00:00Z",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "Explore the intersection of code and art in this mesmerizing live session on generative design. Using p5.js and WebGL shaders, we'll build real-time particle systems, reaction-diffusion simulations, and procedurally generated abstract art. The session emphasizes creative exploration over rigid tutorials — expect mistakes, happy accidents, and genuine experimentation. Ideal for artists who want to learn coding and engineers who want to explore their creative side. All sketches are released under Creative Commons.",
    host: "Studio Chromatic",
    viewers: 7200,
    isLive: true,
    duration: "3h 00m",
    tags: ["Generative", "p5.js", "WebGL", "Creative Coding"],
  },
];

export const CATEGORIES: Category[] = ["Tech", "Music", "Gaming", "Education", "Sports", "Art"];
