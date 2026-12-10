"use client";

import React, { useState, useMemo, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MyHayatCard } from "@/components/ui/MyHayatCard";
import { BrandLinkButton } from "@/components/ui/BrandLinkButton";
import { BrandSparkleTitle } from "@/components/ui/BrandSparkleTitle";
import { Search, BookOpen, Brain, Heart, Shield, Users, Mic, Sparkles, ArrowRight, Filter, Clock, X } from "lucide-react";
import { JapaneseCubesPattern } from "@/components/ui/JapaneseCubesPattern";

type ContentCategory = "all" | "design-notes" | "wellness" | "lebanese-context" | "guides" | "community" | "science" | "cbt-worksheets";

interface ContentItem {
  id: string;
  title: string;
  excerpt: string;
  category: ContentCategory;
  categoryLabel: string;
  readTime: string;
  icon: React.ReactNode;
  accent: string;
  borderColor: string;
  shadowColor: string;
  featured?: boolean;
}

const CONTENT_ITEMS: ContentItem[] = [
  // ── Prototype design notes ──
  {
    id: "purpose-built-ai",
    title: "Designing for Lebanese Arabic and Arabizi",
    excerpt: "Why everyday language and local context matter when designing a reflective chat experience.",
    category: "design-notes",
    categoryLabel: "Design Notes",
    readTime: "8 min",
    icon: <Brain className="w-6 h-6" />,
    accent: "from-myhayat-pink to-purple-500",
    borderColor: "border-myhayat-pink",
    shadowColor: "shadow-[6px_6px_0px_0px_var(--color-myhayat-pink)]",
    featured: true,
  },
  {
    id: "real-world-outcomes",
    title: "What an Outcomes Study Would Need to Measure",
    excerpt: "A look at the kinds of evidence needed to tell whether a tool improves outcomes. My Hayat is not reporting user outcomes here.",
    category: "design-notes",
    categoryLabel: "Design Notes",
    readTime: "12 min",
    icon: <Brain className="w-6 h-6" />,
    accent: "from-purple-500 to-myhayat-salmon",
    borderColor: "border-purple-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#a78bfa]",
  },
  {
    id: "dose-response",
    title: "Engagement Is Not an Outcome",
    excerpt: "Why time spent chatting cannot, on its own, tell us whether someone feels or functions better.",
    category: "design-notes",
    categoryLabel: "Design Notes",
    readTime: "10 min",
    icon: <Brain className="w-6 h-6" />,
    accent: "from-myhayat-salmon to-myhayat-yellow",
    borderColor: "border-myhayat-salmon",
    shadowColor: "shadow-[var(--shadow-curved)]",
  },
  {
    id: "safety-benchmarks",
    title: "How to Think About Safety Benchmarks",
    excerpt: "How test scenarios, clear rating criteria, and acknowledged limits can make a safety evaluation easier to interpret. No comparative score is reported here.",
    category: "design-notes",
    categoryLabel: "Design Notes",
    readTime: "7 min",
    icon: <Shield className="w-6 h-6" />,
    accent: "from-emerald-500 to-teal-500",
    borderColor: "border-emerald-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#34d399]",
  },
  {
    id: "behavioral-activation",
    title: "Language, Routines, and Reflection",
    excerpt: "Why noticing changes in daily routines can be a prompt for reflection, without drawing clinical conclusions from a conversation.",
    category: "design-notes",
    categoryLabel: "Design Notes",
    readTime: "11 min",
    icon: <Brain className="w-6 h-6" />,
    accent: "from-blue-500 to-indigo-500",
    borderColor: "border-blue-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#60a5fa]",
  },
  // ── Wellness & Self-Care ──
  {
    id: "grounding-techniques",
    title: "5 Grounding Techniques That Work in Under 2 Minutes",
    excerpt: "When anxiety spikes, your body needs an anchor. These five evidence-based techniques — from the 5-4-3-2-1 method to cold water immersion — can calm your nervous system fast.",
    category: "wellness",
    categoryLabel: "Wellness",
    readTime: "4 min",
    icon: <Heart className="w-6 h-6" />,
    accent: "from-myhayat-pink to-myhayat-salmon",
    borderColor: "border-myhayat-pink",
    shadowColor: "shadow-[var(--shadow-curved-pink)]",
  },
  {
    id: "sleep-anxiety-connection",
    title: "The Sleep-Anxiety Connection: Breaking the Cycle",
    excerpt: "Poor sleep fuels anxiety, and anxiety ruins sleep. Understanding this bidirectional relationship is the first step toward reclaiming your nights — and your peace of mind.",
    category: "wellness",
    categoryLabel: "Wellness",
    readTime: "6 min",
    icon: <Heart className="w-6 h-6" />,
    accent: "from-indigo-500 to-purple-400",
    borderColor: "border-indigo-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#818cf8]",
  },
  {
    id: "journaling-mental-health",
    title: "Journaling for Mental Health: A Beginner's Guide",
    excerpt: "Writing down your thoughts isn't just therapeutic — it's clinically proven to reduce symptoms of depression and anxiety. Here's how to start a journaling practice that sticks.",
    category: "wellness",
    categoryLabel: "Wellness",
    readTime: "5 min",
    icon: <BookOpen className="w-6 h-6" />,
    accent: "from-myhayat-yellow to-amber-400",
    borderColor: "border-myhayat-yellow",
    shadowColor: "shadow-[6px_6px_0px_0px_var(--color-myhayat-yellow)]",
  },
  {
    id: "breathwork",
    title: "Breathwork for Beginners: 4-7-8 and Box Breathing Explained",
    excerpt: "Your breath is the fastest lever you have for calming the nervous system. Learn two evidence-based techniques that therapists recommend for panic attacks and everyday stress.",
    category: "wellness",
    categoryLabel: "Wellness",
    readTime: "4 min",
    icon: <Heart className="w-6 h-6" />,
    accent: "from-teal-400 to-cyan-400",
    borderColor: "border-teal-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#2dd4bf]",
  },
  {
    id: "digital-detox",
    title: "Digital Detox: When Your Phone Becomes a Source of Anxiety",
    excerpt: "Doom-scrolling isn't just a habit — it's a clinically recognized anxiety amplifier. Here's how to build a healthier relationship with your devices without going completely offline.",
    category: "wellness",
    categoryLabel: "Wellness",
    readTime: "5 min",
    icon: <Heart className="w-6 h-6" />,
    accent: "from-rose-400 to-pink-500",
    borderColor: "border-rose-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#fb7185]",
  },
  // ── Lebanese Context ──
  {
    id: "mental-health-lebanon-crisis",
    title: "Mental Health in Lebanon: A Crisis Within a Crisis",
    excerpt: "A look at some barriers people in Lebanon face when seeking mental health support, including cost, distance, and stigma.",
    category: "lebanese-context",
    categoryLabel: "Lebanese Context",
    readTime: "9 min",
    icon: <Users className="w-6 h-6" />,
    accent: "from-red-500 to-myhayat-pink",
    borderColor: "border-red-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#f87171]",
    featured: true,
  },
  {
    id: "stigma-lebanese-culture",
    title: "\"Majnoun\": Breaking the Stigma of Mental Health in Lebanese Culture",
    excerpt: "In a culture where seeking help is often seen as weakness — \"shu bado el 3alam yi2ul\" — technology offers a private, judgment-free bridge to support that respects tradition while embracing progress.",
    category: "lebanese-context",
    categoryLabel: "Lebanese Context",
    readTime: "7 min",
    icon: <Users className="w-6 h-6" />,
    accent: "from-myhayat-salmon to-orange-400",
    borderColor: "border-myhayat-salmon",
    shadowColor: "shadow-[var(--shadow-curved)]",
  },
  {
    id: "diaspora-mental-health",
    title: "The Invisible Weight: Mental Health in the Lebanese Diaspora",
    excerpt: "Survivor's guilt, cultural identity crises, and the constant worry about family back home — Lebanese diaspora communities face unique mental health challenges that mainstream therapy often overlooks.",
    category: "lebanese-context",
    categoryLabel: "Lebanese Context",
    readTime: "8 min",
    icon: <Users className="w-6 h-6" />,
    accent: "from-sky-500 to-blue-500",
    borderColor: "border-sky-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#38bdf8]",
  },
  {
    id: "therapy-lebanese-arabic",
    title: "Why Therapy in Lebanese Arabic Hits Different",
    excerpt: "When you say \"2albe mwa33ani\" it carries emotional weight that \"my heart hurts\" simply doesn't translate. Dialect-native AI understands not just the words, but the cultural subtext behind them.",
    category: "lebanese-context",
    categoryLabel: "Lebanese Context",
    readTime: "6 min",
    icon: <Mic className="w-6 h-6" />,
    accent: "from-emerald-400 to-green-500",
    borderColor: "border-emerald-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#34d399]",
  },
  {
    id: "economic-collapse-mental-toll",
    title: "The Mental Toll of Economic Collapse: Lebanon's Silent Epidemic",
    excerpt: "A look at how financial uncertainty can affect daily routines, relationships, and access to support.",
    category: "lebanese-context",
    categoryLabel: "Lebanese Context",
    readTime: "10 min",
    icon: <Users className="w-6 h-6" />,
    accent: "from-amber-500 to-orange-500",
    borderColor: "border-amber-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#fbbf24]",
  },
  // ── Practical Guides ──
  {
    id: "first-therapy-session",
    title: "What to Expect in the My Hayat Demo",
    excerpt: "See how a sample check-in begins and how reflective questions are presented in the prototype.",
    category: "guides",
    categoryLabel: "Practical Guide",
    readTime: "5 min",
    icon: <BookOpen className="w-6 h-6" />,
    accent: "from-myhayat-pink to-myhayat-yellow",
    borderColor: "border-myhayat-pink",
    shadowColor: "shadow-[var(--shadow-curved-pink)]",
  },
  {
    id: "panic-attack-guide",
    title: "A Resource on Panic Attacks",
    excerpt: "General information about panic attacks. This resource cannot diagnose symptoms or replace medical or emergency care.",
    category: "guides",
    categoryLabel: "Practical Guide",
    readTime: "4 min",
    icon: <Shield className="w-6 h-6" />,
    accent: "from-red-500 to-rose-500",
    borderColor: "border-red-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#f87171]",
  },
  {
    id: "setting-boundaries",
    title: "Setting Boundaries: A Step-by-Step Guide for People Pleasers",
    excerpt: "In Lebanese culture, saying \"no\" can feel like betrayal. But boundaries aren't walls — they're bridges to healthier relationships. Here's how to set them without burning bridges.",
    category: "guides",
    categoryLabel: "Practical Guide",
    readTime: "7 min",
    icon: <BookOpen className="w-6 h-6" />,
    accent: "from-violet-500 to-purple-500",
    borderColor: "border-violet-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#8b5cf6]",
  },
  {
    id: "grief-processing",
    title: "Processing Grief: When Loss Doesn't Follow a Timeline",
    excerpt: "The \"stages of grief\" model is outdated. Modern grief science shows that healing is nonlinear — and that's okay. Here's how My Hayat's Echoes feature helps you process loss at your own pace.",
    category: "guides",
    categoryLabel: "Practical Guide",
    readTime: "8 min",
    icon: <Heart className="w-6 h-6" />,
    accent: "from-slate-400 to-gray-500",
    borderColor: "border-slate-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#94a3b8]",
  },
  {
    id: "supporting-loved-one",
    title: "How to Support a Loved One With Depression (Without Burning Out)",
    excerpt: "\"Just be there for them\" is well-meaning but vague. Here are concrete, actionable ways to support someone with depression while protecting your own mental health.",
    category: "guides",
    categoryLabel: "Practical Guide",
    readTime: "6 min",
    icon: <Users className="w-6 h-6" />,
    accent: "from-pink-400 to-rose-400",
    borderColor: "border-pink-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#f472b6]",
  },
  // ── Illustrative Stories ──
  {
    id: "aya-story",
    title: "Aya's Story: Finding My Voice After the Explosion",
    excerpt: "At 22, Aya survived the Beirut explosion and lost her hearing in one ear. Two years later, she found a way to talk about it for the first time — through an AI that spoke her language.",
    category: "community",
    categoryLabel: "Community Story",
    readTime: "6 min",
    icon: <Heart className="w-6 h-6" />,
    accent: "from-myhayat-pink to-rose-400",
    borderColor: "border-myhayat-pink",
    shadowColor: "shadow-[var(--shadow-curved-pink)]",
  },
  {
    id: "rami-story",
    title: "Rami's Story: When Your Career Ends and Your Mind Breaks",
    excerpt: "A former software engineer in Beirut, Rami lost his job, his savings, and his sense of purpose in 6 months. Here's how he started rebuilding — one conversation at a time.",
    category: "community",
    categoryLabel: "Community Story",
    readTime: "7 min",
    icon: <Heart className="w-6 h-6" />,
    accent: "from-blue-400 to-cyan-400",
    borderColor: "border-blue-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#60a5fa]",
  },
  {
    id: "um-ali-story",
    title: "Um Ali's Story: An Older Woman Learns to Ask for Help",
    excerpt: "At 58, Um Ali never imagined she'd talk to a phone about her feelings. But when her children emigrated and loneliness set in, she found something unexpected: a listener who never judged.",
    category: "community",
    categoryLabel: "Community Story",
    readTime: "5 min",
    icon: <Heart className="w-6 h-6" />,
    accent: "from-amber-400 to-yellow-400",
    borderColor: "border-amber-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#fbbf24]",
  },
  {
    id: "samar-story",
    title: "Samar's Story: Diaspora Guilt and the Weight of Two Worlds",
    excerpt: "Living in Montreal, Samar felt guilty for leaving Lebanon and guilty for not being happy abroad. She needed someone who understood both worlds — and didn't ask her to choose.",
    category: "community",
    categoryLabel: "Community Story",
    readTime: "6 min",
    icon: <Heart className="w-6 h-6" />,
    accent: "from-teal-400 to-emerald-400",
    borderColor: "border-teal-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#2dd4bf]",
  },
  {
    id: "michel-story",
    title: "Michel's Story: A Father Who Finally Learned to Feel",
    excerpt: "Growing up in Jounieh, Michel was taught that men don't cry. At 42, after his divorce, he realized that bottling everything up wasn't strength — it was slow self-destruction.",
    category: "community",
    categoryLabel: "Community Story",
    readTime: "7 min",
    icon: <Heart className="w-6 h-6" />,
    accent: "from-indigo-400 to-violet-400",
    borderColor: "border-indigo-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#818cf8]",
  },
  // ── Science & Technology ──
  {
    id: "how-we-train",
    title: "How We Design the My Hayat Prototype",
    excerpt: "A look at language guidance, conversation design, and the limits of an early prototype.",
    category: "science",
    categoryLabel: "Science & Tech",
    readTime: "10 min",
    icon: <Sparkles className="w-6 h-6" />,
    accent: "from-myhayat-yellow to-amber-400",
    borderColor: "border-myhayat-yellow",
    shadowColor: "shadow-[6px_6px_0px_0px_var(--color-myhayat-yellow)]",
    featured: true,
  },
  {
    id: "minimized-exposure",
    title: "Why We Start With Questions",
    excerpt: "A design note on keeping check-ins focused on listening and reflection.",
    category: "science",
    categoryLabel: "Science & Tech",
    readTime: "8 min",
    icon: <Shield className="w-6 h-6" />,
    accent: "from-emerald-500 to-teal-400",
    borderColor: "border-emerald-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#34d399]",
  },
  {
    id: "pattern-recognition",
    title: "Reflecting on Recurring Patterns",
    excerpt: "How a reflective prompt can help you think about a recurring concern without treating it as a diagnosis.",
    category: "science",
    categoryLabel: "Science & Tech",
    readTime: "7 min",
    icon: <Brain className="w-6 h-6" />,
    accent: "from-violet-500 to-purple-400",
    borderColor: "border-violet-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#8b5cf6]",
  },
  {
    id: "trust-factor",
    title: "What Evidence Would Earn Trust?",
    excerpt: "Why clear limitations and transparent evaluation matter for tools that discuss mental health.",
    category: "science",
    categoryLabel: "Science & Tech",
    readTime: "9 min",
    icon: <Shield className="w-6 h-6" />,
    accent: "from-myhayat-salmon to-red-400",
    borderColor: "border-myhayat-salmon",
    shadowColor: "shadow-[var(--shadow-curved)]",
  },
  {
    id: "perinatal-depression",
    title: "Design Questions About Perinatal Support",
    excerpt: "Questions to consider when designing for pregnancy and the months after birth. This is not a My Hayat study or treatment recommendation.",
    category: "science",
    categoryLabel: "Science & Tech",
    readTime: "11 min",
    icon: <Heart className="w-6 h-6" />,
    accent: "from-pink-400 to-rose-300",
    borderColor: "border-pink-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#f472b6]",
  },
  // ── CBT Worksheets & Resources ──
  {
    id: "what-is-rebt",
    title: "What Is Rational Emotive Behavior Therapy (REBT)?",
    excerpt: "Understand the core principles of REBT, a form of cognitive behavioral therapy that helps identify and change irrational beliefs.",
    category: "cbt-worksheets",
    categoryLabel: "CBT Resource",
    readTime: "5 min",
    icon: <BookOpen className="w-6 h-6" />,
    accent: "from-blue-500 to-indigo-500",
    borderColor: "border-blue-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#60a5fa]",
  },
  {
    id: "tact-using-pauses-assertively",
    title: "TACT – Using Pauses Assertively",
    excerpt: "Learn how intentional pausing can de-escalate tension and help you respond assertively rather than reactively.",
    category: "cbt-worksheets",
    categoryLabel: "CBT Resource",
    readTime: "4 min",
    icon: <BookOpen className="w-6 h-6" />,
    accent: "from-teal-400 to-cyan-400",
    borderColor: "border-teal-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#2dd4bf]",
  },
  {
    id: "what-is-dbt",
    title: "What Is Dialectical Behavior Therapy (DBT)?",
    excerpt: "An introduction to DBT, focusing on emotional regulation, mindfulness, distress tolerance, and interpersonal effectiveness.",
    category: "cbt-worksheets",
    categoryLabel: "CBT Resource",
    readTime: "7 min",
    icon: <BookOpen className="w-6 h-6" />,
    accent: "from-myhayat-pink to-myhayat-lavender",
    borderColor: "border-myhayat-pink",
    shadowColor: "shadow-[var(--shadow-curved-pink)]",
  },
  {
    id: "stop-ending-conversations-assertively",
    title: "STOP – Ending Conversations Assertively",
    excerpt: "A practical worksheet guiding you on how to set boundaries and end difficult conversations with respect and clarity.",
    category: "cbt-worksheets",
    categoryLabel: "CBT Resource",
    readTime: "3 min",
    icon: <BookOpen className="w-6 h-6" />,
    accent: "from-amber-400 to-orange-400",
    borderColor: "border-amber-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#fbbf24]",
  },
  {
    id: "lace-using-empathy-assertively",
    title: "LACE – Using Empathy Assertively",
    excerpt: "Balance assertiveness with empathy using the LACE technique, improving interpersonal communication.",
    category: "cbt-worksheets",
    categoryLabel: "CBT Resource",
    readTime: "5 min",
    icon: <BookOpen className="w-6 h-6" />,
    accent: "from-emerald-400 to-green-500",
    borderColor: "border-emerald-400",
    shadowColor: "shadow-[6px_6px_0px_0px_#34d399]",
  },
];

const CATEGORIES: { value: ContentCategory; label: string; icon: React.ReactNode }[] = [
  { value: "all", label: "All Topics", icon: <Filter className="w-4 h-4" /> },
  { value: "design-notes", label: "Design Notes", icon: <Brain className="w-4 h-4" /> },
  { value: "wellness", label: "Wellness", icon: <Heart className="w-4 h-4" /> },
  { value: "lebanese-context", label: "Lebanese Context", icon: <Users className="w-4 h-4" /> },
  { value: "guides", label: "Practical Guides", icon: <BookOpen className="w-4 h-4" /> },
  { value: "community", label: "Illustrative Stories", icon: <Mic className="w-4 h-4" /> },
  { value: "science", label: "Science & Tech", icon: <Sparkles className="w-4 h-4" /> },
  { value: "cbt-worksheets", label: "CBT Worksheets", icon: <BookOpen className="w-4 h-4" /> },
];

function ResourceCard({ item, featured = false }: { item: ContentItem; featured?: boolean }) {
  return (
    <MyHayatCard noPattern edgeGlow={false} className={"h-full bg-[#292c3a] dark:bg-[#211723] border-[3px] overflow-hidden flex flex-col " + item.borderColor + " " + item.shadowColor}>
      {/* Static Japanese isometric cube pattern, restricted to the card background. */}
      <JapaneseCubesPattern variant="cubes-3d" colorScheme="warm" size={28} opacity={0.13} className="absolute inset-0 z-0 pointer-events-none" />
      <div className="relative z-10 flex h-full flex-col p-5 md:p-6 gap-3.5">
        <div className="flex items-center gap-2 text-myhayat-yellow text-xs font-bold uppercase tracking-wider">
          {item.icon}
          {item.categoryLabel}
        </div>
        <h3 className={"font-titan leading-tight text-white " + (featured ? "text-xl" : "text-lg")}>{item.title}</h3>
        <p className="text-gray-200 text-sm leading-relaxed flex-1">{item.excerpt}</p>
        <div className="mt-auto pt-3 border-t border-white/20 flex flex-wrap justify-between items-center gap-2">
          <div className="text-xs text-white/75">
            <span className="inline-flex items-center gap-1.5"><Clock aria-hidden="true" className="size-3" />{item.readTime}</span>
          </div>
          {/* The Read pill alone is interactive: no links wrapped around card or article content. */}
          <Link href={"/education-hub/" + item.id}
            aria-label={"Read " + item.title}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-myhayat-yellow bg-myhayat-salmon text-[#292c3a] min-h-11 px-4 py-2 text-sm font-extrabold shadow-[2px_2px_0px_0px_#FEC810] hover:bg-myhayat-yellow focus-visible:outline-2 focus-visible:outline-white">
            Read <ArrowRight size={15} className="rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </MyHayatCard>
  );
}

export default function EducationHub() {
  const searchInput = useRef<HTMLInputElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ContentCategory>("all");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return CONTENT_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const matchesSearch = !normalizedQuery ||
        [item.title, item.excerpt, item.categoryLabel].some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        );
      return matchesCategory && matchesSearch;
    });
  }, [normalizedQuery, activeCategory]);

  const featuredItems = CONTENT_ITEMS.filter((item) => item.featured);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-myhayat-offwhite dark:bg-[#1a0a14] relative text-gray-900 dark:text-gray-100 font-sans">
      <Navbar />

      <main className="flex-grow w-full">
        {/* HERO SECTION */}
        <section className="relative pt-28 pb-14 px-5 md:pt-32 md:pb-20 md:px-8 overflow-hidden">
          <div className="absolute inset-0 gradient-warm opacity-35 dark:opacity-25 pointer-events-none" />
          
          {/* Decorative SVGs */}
          <img src="/decor_mushroom_1.svg" alt="" className="absolute top-20 right-10 w-32 h-32 opacity-10 animate-float hidden lg:block" />
          <img src="/decor_rainbow.svg" alt="" className="absolute bottom-0 left-0 w-64 h-64 opacity-8 hidden lg:block" />
          <img src="/decor_twinkle_pink.svg" alt="" className="absolute top-40 left-20 w-8 h-8 opacity-30 animate-pulse hidden md:block" />
          <img src="/decor_twinkle_yellow.svg" alt="" className="absolute top-60 right-40 w-6 h-6 opacity-30 animate-pulse hidden md:block" style={{ animationDelay: "1s" }} />
          
          <div className="relative z-10 max-w-7xl mx-auto text-center space-y-8">
            {/* Watermelon decoration */}
            <div className="inline-flex items-center gap-2 sm:gap-3">
              <Image src="/Watermelon.png" alt="" width={48} height={48} className="size-8 sm:size-12 motion-safe:animate-bounce-slow" />
              <span className="px-4 py-1.5 bg-myhayat-yellow text-gray-900 font-bold rounded-full text-sm uppercase tracking-wider border-2 border-white shadow-sm">
                Education Hub
              </span>
              <Image src="/Watermelon.png" alt="" width={48} height={48} className="size-8 sm:size-12 motion-safe:animate-bounce-slow scale-x-[-1]" style={{ animationDelay: "0.5s" }} />
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-titan leading-tight text-balance">
              <BrandSparkleTitle count={11}>Learn. Heal. Grow.</BrandSparkleTitle>
            </h1>
            
            <p className="text-base sm:text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Design notes, practical resources, and illustrative stories for the Lebanese community.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="relative">
                <Search aria-hidden="true" className="pointer-events-none absolute start-5 top-1/2 -translate-y-1/2 size-5 text-gray-600 dark:text-gray-300" />
                <input
                  ref={searchInput}
                  type="search"
                  aria-label="Search educational resources"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles, guides, research..."
                  className="w-full h-14 sm:h-16 ps-14 pe-14 rounded-full border-4 border-myhayat-salmon dark:border-myhayat-pink/50 bg-white dark:bg-[#251320] text-base sm:text-lg [&::-webkit-search-cancel-button]:appearance-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-700 dark:focus-visible:outline-myhayat-yellow shadow-[var(--shadow-curved)] transition-all"
                />
                {searchQuery && (
                  <button type="button" aria-label="Clear search"
                    onClick={() => { setSearchQuery(""); searchInput.current?.focus(); }}
                    className="absolute end-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-gray-700 hover:bg-pink-50 focus-visible:outline-2 focus-visible:outline-pink-700 dark:text-gray-200 dark:hover:bg-white/10 dark:focus-visible:outline-myhayat-yellow">
                    <X size={18} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Uniform, responsive category buttons */}
        <section className="px-4 md:px-8 max-w-7xl mx-auto -mt-6 relative z-20 mb-12" aria-label="Filter educational resources">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 justify-items-stretch">
            {CATEGORIES.map((cat) => (
              <button key={cat.value} type="button" onClick={() => setActiveCategory(cat.value)}
                aria-pressed={activeCategory === cat.value}
                className={"w-full min-w-0 min-h-12 px-2 py-2 flex items-center justify-center gap-1.5 rounded-2xl sm:rounded-full font-bold text-xs leading-tight sm:text-sm border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-700 dark:focus-visible:outline-myhayat-yellow " +
                  (activeCategory === cat.value
                    ? "bg-myhayat-pink text-[#291528] border-myhayat-salmon shadow-[3px_3px_0px_0px_var(--color-myhayat-salmon)]"
                    : "bg-white dark:bg-[#251320] text-gray-700 dark:text-gray-200 border-myhayat-salmon/50 hover:border-myhayat-pink")}>
                <span aria-hidden="true" className="shrink-0">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </section>

        {activeCategory === "all" && !normalizedQuery && (
          <section className="px-4 md:px-8 max-w-7xl mx-auto mb-16">
            <h2 className="text-3xl font-titan mb-8 flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-myhayat-yellow" />
              Featured Resources
            </h2>
            <p className="mb-5 max-w-2xl text-sm text-gray-700 dark:text-gray-300">Design notes describe prototype goals. Community stories are illustrative, not testimonials or clinical evidence.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {featuredItems.map((item) => (
                <ResourceCard key={item.id} item={item} featured />
              ))}
            </div>
          </section>
        )}

        <section className="px-4 md:px-8 max-w-7xl mx-auto mb-14 md:mb-20">
          {activeCategory === "community" && <p className="mb-4 text-sm text-gray-700 dark:text-gray-300">These scenarios are illustrative, not testimonials.</p>}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-7">
            <h2 className="text-3xl font-titan flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-myhayat-salmon" />
              {activeCategory === "all" ? "All Resources" : CATEGORIES.find((cat) => cat.value === activeCategory)?.label}
            </h2>
            <span role="status" className="text-sm text-gray-600 dark:text-gray-300">
              {filteredItems.length} {filteredItems.length === 1 ? "article" : "articles"}
            </span>
          </div>
          {filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <Image src="/Watermelon.png" alt="" width={80} height={80} className="mx-auto mb-4 opacity-40" />
              <p className="text-xl text-gray-500 font-titan">No articles found</p>
              <p className="text-gray-500 mt-2">Try a different search or category</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {filteredItems.map((item) => (
                <ResourceCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>

        {/* CTA BANNER */}
        <section className="mx-4 md:mx-8 mb-24">
          <div className="max-w-7xl mx-auto relative isolate rounded-3xl md:rounded-[3rem] bg-linear-to-br from-myhayat-pink via-myhayat-salmon to-myhayat-yellow p-6 sm:p-10 md:p-16 overflow-hidden border-4 border-white/20 text-[#291528]">
            <JapaneseCubesPattern size={28} opacity={0.1} className={"absolute inset-0 pointer-events-none -z-10" + " mix-blend-overlay"} />
            <img src="/decor_cloud_1.svg" alt="" className="absolute -bottom-20 -right-20 w-96 opacity-10" />
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-5 lg:gap-8">
              <div className="flex-1 text-center lg:text-start space-y-3">
                <h2 className="text-3xl md:text-5xl font-titan leading-tight text-balance">
                  See how the demo works
                </h2>
                <p className="text-base md:text-lg max-w-xl">
                  Try a guided demo of the pre-beta experience in Lebanese Arabic or Arabizi. It is not therapy or crisis support.
                </p>
              </div>
              <div className="shrink-0 flex flex-col sm:flex-row gap-4 items-center">
                <BrandLinkButton href="/chat" variant="outline" className="w-full sm:w-auto text-lg px-8">
                  Try a Free Demo
                </BrandLinkButton>
                <img src="/Illustrations/mom and her daughter are painting a picture.svg" alt="" className="w-36 h-auto hidden xl:block" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
