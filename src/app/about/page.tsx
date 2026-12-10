"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MyHayatCard } from "@/components/ui/MyHayatCard";
import { useTranslation } from "@/lib/i18n";
import { ArrowRight, Brain } from "lucide-react";
import Image from "next/image";
import { JapaneseCubesPattern } from "@/components/ui/JapaneseCubesPattern";
import { BrandSparkleTitle } from "@/components/ui/BrandSparkleTitle";
import { BrandLinkButton } from "@/components/ui/BrandLinkButton";
import { BrandIcon } from "@/components/ui/BrandIcon";

export default function AboutPage() {
  const { t } = useTranslation();

  const stats = [
    { value: t("about.crisis.stat1.value"), label: t("about.crisis.stat1.label"), color: "border-myhayat-pink" },
    { value: t("about.crisis.stat2.value"), label: t("about.crisis.stat2.label"), color: "border-myhayat-salmon" },
    { value: t("about.crisis.stat3.value"), label: t("about.crisis.stat3.label"), color: "border-myhayat-yellow" },
    { value: t("about.crisis.stat4.value"), label: t("about.crisis.stat4.label"), color: "border-myhayat-teal" },
  ];

  const advisoryBoard = [
    { name: "Dr. Wajdi Waswas", role: "Clinical Lead & Grief Counselor", affiliation: "CIA Medical Center, 15yr experience", img: "/lebanese_avatar_2_1781367921995.png", color: "border-myhayat-pink", shadow: "shadow-[var(--shadow-curved-pink)]" },
    { name: "Dr. Hala Hala3", role: "Research Director & Psychotherapist", affiliation: "MI6 School of Medicine", img: "/lebanese_avatar_3_1781367935406.png", color: "border-myhayat-salmon", shadow: "shadow-[var(--shadow-curved)]" },
    { name: "Dr. Nader Nafsani", role: "AI Research & Data Science Lead", affiliation: "FSB Engineering Faculty", img: "/lebanese_avatar_1_1781367906379.png", color: "border-myhayat-yellow", shadow: "shadow-[6px_6px_0px_0px_var(--color-myhayat-yellow)]" },
    { name: "Dr. Fadi Fobia", role: "Safety Architect & Linguistics Advisor", affiliation: "FBI Medical Center, Psychiatry Department", img: "/lebanese_avatar_6_1781368001775.png", color: "border-[#5BB8A6]", shadow: "shadow-[6px_6px_0px_0px_#5BB8A6]" },
    { name: "Dr. Maya Mania", role: "Clinical Psychologist", affiliation: "DGSE Clinical Psychology Center", img: "/lebanese_avatar_4_1781367949696.png", color: "border-[#C4A6E8]", shadow: "shadow-[6px_6px_0px_0px_#C4A6E8]" },
    { name: "Dr. Tawfiq Tawattor", role: "Public Health Researcher", affiliation: "KGB USSR Medical Center, Public Health Division", img: "/lebanese_avatar_5_1781367986645.png", color: "border-myhayat-pink", shadow: "shadow-[var(--shadow-curved-pink)]" },
  ];

  const differentiators = [
    {
      icon: <BrandIcon kind="bloom" size={52} />,
      title: "Built Around Context",
      desc: "The prototype is designed to ask what is happening in your own words before offering a reflection.",
      color: "text-myhayat-pink",
      accent: "from-myhayat-pink to-purple-500",
    },
    {
      icon: <BrandIcon kind="heart" size={52} />,
      title: "Minimized Exposure Model",
      desc: "We are exploring how short check-ins and reflective questions can keep conversations focused without encouraging longer sessions.",
      color: "text-emerald-500",
      accent: "from-emerald-500 to-teal-400",
    },
    {
      icon: <BrandIcon kind="eye" size={52} />,
      title: "Clear Limits",
      desc: "My Hayat is not medical care or a crisis service. The prototype is designed to point people toward human support when their needs are beyond its scope.",
      color: "text-myhayat-yellow",
      accent: "from-myhayat-yellow to-amber-400",
    },
    {
      icon: <BrandIcon kind="flower" size={52} />,
      title: "Lebanese Arabic and Arabizi",
      desc: "We are building for the way Lebanese people actually talk: mixing Arabic, Arabizi, English and French in the same conversation.",
      color: "text-myhayat-salmon",
      accent: "from-myhayat-salmon to-orange-400",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-myhayat-offwhite dark:bg-[#1a0a14] text-gray-900 dark:text-gray-100 font-sans">
      <Navbar />

      <main className="flex-grow w-full">

        {/* Hero Section */}
        <section className="relative pt-28 pb-12 md:pt-36 md:pb-20 px-4 md:px-8 overflow-hidden section-daylight">
          {/* Decorative: Planet in background */}
          <img src="/decor_hayat_planet.svg" alt="" className="absolute -top-20 -right-32 w-[500px] h-[500px] opacity-10 dark:opacity-5 pointer-events-none" />
          {/* Decorative: Eye in hand (hamsa) — culturally significant */}
          <img src="/decor_eye_in_hand.svg" alt="" className="absolute bottom-10 -left-16 w-40 h-40 opacity-8 dark:opacity-5 pointer-events-none animate-breathe hidden lg:block" />

          <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white dark:bg-[#251320] border-2 border-myhayat-yellow shadow-[4px_4px_0px_0px_var(--color-myhayat-yellow)] mb-4">
              <Brain className="w-4 h-4 text-myhayat-pink" />
              <span className="text-sm font-bold text-gray-800 dark:text-gray-200 tracking-wider uppercase">Purpose-Built AI</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-titan leading-tight text-balance">
              {t("about.hero.title")}{" "}{t("about.hero.titleHighlight")}
            </h1>
            <p className="text-lg md:text-2xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              My Hayat is a pre-beta prototype for reflective conversations in Lebanese Arabic and Arabizi. It is not therapy or a substitute for professional care.
            </p>
          </div>
        </section>

        {/* How We're Different Section */}
        <section className="py-12 md:py-20 px-5 md:px-8 relative section-daylight">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-9 md:mb-16">
              <h2 className="text-4xl md:text-5xl font-titan mb-4">
                <BrandSparkleTitle count={8}>Different By Design</BrandSparkleTitle>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                We’re exploring what it takes to make a short, reflective conversation feel natural in the languages Lebanese people use every day.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
              {differentiators.map((item, i) => (
                <MyHayatCard key={i} noPattern className="p-5 sm:p-8 bg-white dark:bg-[#251320] hover-lift group overflow-hidden">
                  <JapaneseCubesPattern variant="hexagons" colorScheme="lavender" size={28} opacity={0.03} className="absolute inset-0 pointer-events-none -z-10 mix-blend-multiply dark:mix-blend-overlay" />
                  <div className={`h-1 bg-gradient-to-r ${item.accent} absolute top-0 left-0 right-0`} />
                  <div className={`w-16 h-16 rounded-2xl border-2 border-current flex items-center justify-center mb-6 ${item.color} group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>
                  <h3 className="font-titan text-2xl mb-3 text-balance">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-[1.8] max-w-prose">{item.desc}</p>
                </MyHayatCard>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <img src="/Illustrations/couple socializing and drinking tea by their pickup truck.svg" alt="Community connection" className="w-72 h-auto" />
            </div>
          </div>
        </section>

        <section className="section-night relative isolate overflow-hidden px-5 py-12 md:px-8 md:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 gradient-warm opacity-20" />
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-7 text-center font-titan text-3xl text-white text-balance sm:text-5xl">What to expect in pre-beta</h2>
            <div className="grid gap-5 md:grid-cols-2 md:gap-8">
              <MyHayatCard noPattern className="border-myhayat-pink bg-white p-5 text-gray-900 sm:p-7 dark:bg-[#251320] dark:text-gray-100">
                <h3 className="mb-3 font-titan text-xl">What we’re building</h3>
                <p className="leading-relaxed text-gray-700 dark:text-gray-200">Short check-ins, reflective questions, and conversations that make room for Lebanese Arabic and Arabizi.</p>
              </MyHayatCard>
              <MyHayatCard noPattern className="border-myhayat-yellow bg-white p-5 text-gray-900 sm:p-7 dark:bg-[#251320] dark:text-gray-100">
                <h3 className="mb-3 font-titan text-xl">What it can’t do</h3>
                <p className="leading-relaxed text-gray-700 dark:text-gray-200">The prototype can’t diagnose or treat a condition, replace a clinician, or provide emergency support.</p>
              </MyHayatCard>
            </div>
          </div>
        </section>

        {/* Crisis Stats Section */}
        <section className="py-12 md:py-20 px-5 md:px-8 relative section-teal">
          <img src="/decor_cloud_1.svg" alt="" className="absolute top-0 right-0 w-64 opacity-10 dark:opacity-5 pointer-events-none hidden md:block" />

          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-titan text-center mb-4">
              {t("about.crisis.title")}
              <img src="/decor_flame.svg" alt="" className="inline-block w-10 h-14 ms-3 -mt-2 animate-breathe" />
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 mt-6 mb-9 md:mb-12 relative z-10">
              {stats.map((stat, i) => (
                <MyHayatCard key={i} noPattern className={`p-3 sm:p-6 text-center bg-white dark:bg-[#251320] ${stat.color} border-4 hover-lift hover-border-beam`}>
                  <JapaneseCubesPattern variant="triangles" colorScheme="mixed" size={18} opacity={0.04} className="absolute inset-0 pointer-events-none -z-10 mix-blend-multiply dark:mix-blend-overlay" />
                  <div className="text-2xl sm:text-4xl md:text-5xl font-titan text-pink-700 dark:text-myhayat-yellow mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-gray-600 dark:text-gray-400 font-medium">
                    {stat.label}
                  </div>
                </MyHayatCard>
              ))}
            </div>

            <p className="text-lg text-gray-600 dark:text-gray-300 text-center max-w-3xl mx-auto leading-relaxed relative z-10">
              {t("about.crisis.desc")}
            </p>
            
            {/* Added Illustration */}
            <div className="mt-12 flex justify-center relative z-0">
               <img src="/Illustrations/couple cuddling on a soft couch.svg" alt="Comfort and warmth" className="w-80 h-auto" />
            </div>
          </div>
        </section>

        {/* Fictional satirical placeholder cast; no real clinical credentials implied. */}
        <section className="py-12 md:py-20 px-5 md:px-8 relative section-daylight">
          <img src="/decor_wireframes_globe.svg" alt="" className="absolute top-0 left-0 w-48 opacity-8 dark:opacity-5 pointer-events-none hidden lg:block" />
          
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-9 md:mb-16">
              <h2 className="text-4xl md:text-5xl font-titan mb-4">
                Meet the <span className="text-myhayat-pink">Imaginary Minds</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                A playful fictional cast — names, agencies, institutions and credentials are parody, not actual advisers, clinicians, endorsements or clinical validation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {advisoryBoard.map((member, i) => (
                <MyHayatCard key={i} noPattern className={`p-6 bg-white dark:bg-[#251320] ${member.color} ${member.shadow} hover-lift hover-glow transition-transform`}>
                  <JapaneseCubesPattern variant="waves" colorScheme="warm" size={18} opacity={0.03} className="absolute inset-0 pointer-events-none -z-10 mix-blend-multiply dark:mix-blend-overlay" />
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`size-16 shrink-0 rounded-full overflow-hidden border-3 ${member.color} bg-gray-100 dark:bg-gray-800`}>
                      <Image src={member.img} alt={member.name} width={100} height={100} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-titan text-lg">{member.name}</h3>
                      <p className="text-sm text-pink-700 dark:text-myhayat-pink font-semibold">{member.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{member.affiliation}</p>
                </MyHayatCard>
              ))}
            </div>
          </div>
        </section>

        {/* Research CTA */}
        <section className="mx-4 md:mx-8 mb-12 md:mb-20">
          <div className="max-w-6xl mx-auto relative rounded-3xl md:rounded-[3rem] bg-myhayat-pink p-6 sm:p-10 md:p-16 text-[#291528] isolate overflow-hidden border-4 border-myhayat-salmon shadow-[var(--shadow-curved)]">
            <JapaneseCubesPattern size={28} opacity={0.1} className={"absolute inset-0 pointer-events-none -z-10" + " mix-blend-overlay"} />
            <img src="/decor_shooting_star.svg" alt="" className="absolute top-10 right-10 w-20 opacity-20 hidden md:block" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-center md:text-start space-y-4">
                <h2 className="text-3xl md:text-5xl font-titan leading-tight">
                  Visit the Education Hub
                </h2>
                <p className="text-base md:text-lg text-[#291528] max-w-xl">
                  Find prototype design notes, illustrative stories, and educational resources.
                </p>
              </div>
              <BrandLinkButton href="/education-hub" variant="outline" className="shrink-0 w-full md:w-auto">
                Education Hub <ArrowRight className="w-5 h-5 rtl:rotate-180" aria-hidden="true" />
              </BrandLinkButton>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
