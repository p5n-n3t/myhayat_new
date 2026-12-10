"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { ARTICLES } from "@/lib/content/articles";
import { ARTICLE_SEO_MAP } from "@/lib/content/article-seo";
import { articleJsonLd } from "@/lib/seo";
import { useTranslation } from "@/lib/i18n";

export default function EducationHubArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = React.use(params);
  
  const slug = resolvedParams.slug;
  const { locale, t } = useTranslation();
  
  const articleObj = ARTICLES[slug];
  const article = articleObj ? articleObj[locale as "en" | "ar"] : {
    title: slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" "),
    body: <p className="lead">Content coming soon...</p>
  };

  const articleSeo = ARTICLE_SEO_MAP[slug];
  const articleSchema = articleSeo
    ? articleJsonLd({
        slug,
        title: articleSeo.title,
        description: articleSeo.description,
        category: articleSeo.category,
        publishedTime: articleSeo.publishedTime,
        modifiedTime: articleSeo.modifiedTime,
        locale: locale as "en" | "ar",
      })
    : null;

  const isAr = locale === "ar";
  const isDesignNote = articleObj?.kind === "design-note";
  const isIllustrativeStory = articleObj?.kind === "illustrative-story";

  return (
    <>
      {articleSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      ) : null}
      <div className="min-h-screen flex flex-col bg-myhayat-offwhite dark:bg-[#1a0a14] text-gray-900 dark:text-gray-100 font-sans">
      <Navbar />
      <main className="flex-grow w-full relative isolate overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-myhayat-yellow/20 to-transparent -z-10" />
        <img src="/decor_wireframes_donut.svg" alt="" className="absolute top-20 end-0 w-64 hidden sm:block opacity-5 pointer-events-none" />

        <article className="pt-28 pb-14 px-5 md:pt-36 md:pb-20 md:px-8">
          <div className="max-w-3xl mx-auto">
            <Link href="/education-hub" className="inline-flex items-center gap-2 min-h-11 text-pink-700 dark:text-myhayat-pink hover:text-pink-800 dark:hover:text-myhayat-yellow hover:underline mb-8 font-bold transition-colors">
              <ArrowLeft className={`w-4 h-4 ${isAr ? "rotate-180" : ""}`} aria-hidden="true" />
              {isAr ? "العودة إلى مركز التعلم" : "Back to Education Hub"}
            </Link>

            <div className="mb-10">
              <div className="mb-4 flex items-center gap-2 text-sm font-bold text-pink-700 dark:text-myhayat-pink">
                <BookOpen className="size-4" aria-hidden="true" />
                {isDesignNote ? (isAr ? "ملاحظات التصميم" : "Prototype Design Note") :
                  isIllustrativeStory ? (isAr ? "قصة توضيحية" : "Illustrative Story") :
                    (isAr ? "مورد تثقيفي" : "Educational Resource")}
              </div>
              <h1 className={`font-titan text-3xl sm:text-4xl md:text-6xl leading-tight text-balance mb-5 ${isAr ? "font-arabic" : ""}`} dir={isAr ? "rtl" : "ltr"}>
                {article.title}
              </h1>
              <p className="border-b border-gray-200 pb-5 text-sm text-gray-700 dark:border-gray-800 dark:text-gray-300">
                {isDesignNote ? (isAr ? "ملاحظات عن التصميم، لا نتائج سريرية." : "About the pre-beta prototype. No clinical findings are reported here.") :
                  isIllustrativeStory ? (isAr ? "سيناريو توضيحي، وليس شهادة مستخدم." : "An illustrative scenario, not a user testimonial.") :
                    (isAr ? "للتثقيف العام، وليس بديلاً عن الرعاية المتخصصة." : "General education, not a substitute for professional care.")}
              </p>
            </div>

            <div className={`prose dark:prose-invert prose-base sm:prose-lg max-w-none text-start prose-p:leading-relaxed prose-headings:font-titan prose-headings:text-pink-800 prose-a:text-pink-700 hover:prose-a:text-pink-900 dark:prose-headings:text-myhayat-pink dark:prose-a:text-myhayat-pink dark:hover:prose-a:text-myhayat-yellow prose-img:rounded-3xl prose-blockquote:border-myhayat-yellow prose-blockquote:bg-myhayat-yellow/10 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:not-italic prose-blockquote:font-titan prose-blockquote:text-xl prose-li:marker:text-myhayat-yellow ${isAr ? "text-right font-arabic prose-headings:font-arabic prose-blockquote:rounded-l-2xl prose-blockquote:border-r-4 prose-blockquote:border-l-0" : "prose-blockquote:rounded-r-2xl prose-blockquote:border-l-4"}`} dir={isAr ? "rtl" : "ltr"}>
              {article.body}
            </div>

            <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center">
              <div className="flex gap-2 flex-wrap">
                {(articleSeo?.keywords ?? ["mental health", "Lebanon", "AI"]).slice(0, 3).map((keyword) => (
                  <span key={keyword} className="max-w-full break-words px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">#{keyword.replace(/\s+/g, "-")}</span>
                ))}
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
    </>
  );
}
