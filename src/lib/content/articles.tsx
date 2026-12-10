import React from "react";

export const ARTICLES: Record<string, {
  kind?: "design-note" | "illustrative-story";
  en: { title: string; body: React.ReactNode };
  ar: { title: string; body: React.ReactNode };
}> = {
  "purpose-built-ai": {
    kind: "design-note",
    en: {
      title: "Designing for Lebanese Arabic and Arabizi",
      body: (
        <>
          <p className="lead">Why everyday language and local context matter when designing a reflective chat experience.</p>
          <p>A useful language check starts with examples of how people actually write, including Arabic script, Arabizi, and messages that mix languages. The aim is to see whether the same prompt still feels readable and natural when a person switches register mid-sentence.</p>
        </>
      ),
    },
    ar: {
      title: "التصميم للهجة اللبنانية والعربيزي",
      body: (
        <>
          <p className="lead" dir="rtl">لماذا تهم اللغة اليومية والسياق المحلي عند تصميم محادثات تساعد على التأمل.</p>
          <p>يبدأ اختبار اللغة بأمثلة تشبه كتابة الناس في الواقع، بالعربية أو العربيزي أو بمزيج من لغات عدّة. والهدف هو معرفة ما إذا بقي الردّ واضحاً وطبيعياً عندما يغيّر الشخص طريقة كلامه في الجملة نفسها.</p>
        </>
      ),
    },
  },
  "real-world-outcomes": {
    kind: "design-note",
    en: {
      title: "What an Outcomes Study Would Need to Measure",
      body: (
        <>
          <p className="lead">A look at the kinds of evidence needed to tell whether a tool improves outcomes. My Hayat is not reporting user outcomes here.</p>
          <p>An outcomes study would need a defined group of participants, a clear measure of change, and a comparison that helps distinguish the tool’s effect from other changes in people’s lives. A prototype walkthrough is not evidence of a health benefit.</p>
        </>
      ),
    },
    ar: {
      title: "ما الذي ينبغي أن تقيسه دراسة النتائج؟",
      body: (
        <>
          <p className="lead" dir="rtl">ما الأدلة اللازمة لمعرفة ما إذا كانت الأداة تحسّن النتائج؟ لا تعرض ماي حياة هنا نتائج للمستخدمين.</p>
          <p>تحتاج دراسة النتائج إلى تحديد المشاركين وطريقة قياس التغيّر ومقارنة تساعد على تمييز أثر الأداة عن التغيّرات الأخرى في حياة الناس. تجربة النموذج الأولي ليست دليلاً على فائدة صحية.</p>
        </>
      ),
    },
  },
  "dose-response": {
    kind: "design-note",
    en: {
      title: "Engagement Is Not an Outcome",
      body: (
        <>
          <p className="lead">Why time spent chatting cannot, on its own, tell us whether someone feels or functions better.</p>
          <p>Someone may return because they found a feature helpful, or because they are having a harder week. Usage alone cannot distinguish these possibilities. Engagement is useful for product design, but it should be reported separately from health outcomes.</p>
        </>
      ),
    },
    ar: {
      title: "التفاعل ليس نتيجة بحد ذاته",
      body: (
        <>
          <p className="lead" dir="rtl">الوقت الذي يقضيه الشخص في المحادثة لا يكفي لمعرفة ما إذا كان حاله قد تحسّن.</p>
          <p>قد يعود الشخص لأن ميزة ما كانت مفيدة، أو لأن أسبوعه كان أصعب. الاستخدام وحده لا يميّز بين الحالتين. يفيد قياس التفاعل في تصميم المنتج، لكن ينبغي عرضه بمعزل عن النتائج الصحية.</p>
        </>
      ),
    },
  },
  "safety-benchmarks": {
    kind: "design-note",
    en: {
      title: "How to Think About Safety Benchmarks",
      body: (
        <>
          <p className="lead">How test scenarios, clear rating criteria, and acknowledged limits can make a safety evaluation easier to interpret. No comparative score is reported here.</p>
          <p>A benchmark should say what counted as an unsafe reply, which test cases and languages were included, and how reviewers resolved disagreements. Tests can reveal failure modes, but they cannot guarantee safety in a live conversation.</p>
        </>
      ),
    },
    ar: {
      title: "كيف نفهم اختبارات السلامة؟",
      body: (
        <>
          <p className="lead" dir="rtl">تساعد سيناريوهات الاختبار ومعايير التقييم الواضحة وشرح حدودها على فهم النتائج. لا ننشر هنا نتيجة مقارنة.</p>
          <p>ينبغي أن يوضح اختبار السلامة ما الذي يُعتبر ردّاً غير آمن، وأي سيناريوهات ولغات شملها، وكيف عالج المراجعون اختلافهم. تكشف الاختبارات مواضع الخلل، لكنها لا تضمن السلامة في المحادثات الفعلية.</p>
        </>
      ),
    },
  },
  "behavioral-activation": {
    kind: "design-note",
    en: {
      title: "Language, Routines, and Reflection",
      body: (
        <>
          <p className="lead">Why noticing changes in daily routines can be a prompt for reflection, without drawing clinical conclusions from a conversation.</p>
          <p>A check-in can ask about one concrete routine instead of assuming what a choice of words means. The person can decide whether a pattern feels useful to reflect on; a chat does not establish why the pattern occurred.</p>
        </>
      ),
    },
    ar: {
      title: "اللغة والعادات اليومية والتأمل",
      body: (
        <>
          <p className="lead" dir="rtl">قد تكون ملاحظة تغيّر العادات اليومية مدخلاً للتأمل، من دون استخلاص نتائج سريرية من المحادثة.</p>
          <p>قد تبدأ المحادثة القصيرة بسؤال عن عادة يومية محددة بدلاً من افتراض معنى اختيار الكلمات. يقرّر الشخص إن كان النمط مفيداً للتأمل؛ فالمحادثة لا تحدّد سبب ظهوره.</p>
        </>
      ),
    },
  },
  "grounding-techniques": {
    en: {
      title: "Grounding Techniques",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Grounding Techniques",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "sleep-anxiety-connection": {
    en: {
      title: "Sleep Anxiety Connection",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Sleep Anxiety Connection",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "journaling-mental-health": {
    en: {
      title: "Journaling Mental Health",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Journaling Mental Health",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "breathwork": {
    en: {
      title: "Breathwork",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Breathwork",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "digital-detox": {
    en: {
      title: "Digital Detox",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Digital Detox",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "mental-health-lebanon-crisis": {
    en: {
      title: "Mental Health Lebanon Crisis",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Mental Health Lebanon Crisis",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "stigma-lebanese-culture": {
    en: {
      title: "Stigma Lebanese Culture",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Stigma Lebanese Culture",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "diaspora-mental-health": {
    en: {
      title: "Diaspora Mental Health",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Diaspora Mental Health",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "therapy-lebanese-arabic": {
    en: {
      title: "Therapy Lebanese Arabic",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Therapy Lebanese Arabic",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "economic-collapse-mental-toll": {
    en: {
      title: "Economic Collapse Mental Toll",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Economic Collapse Mental Toll",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "first-therapy-session": {
    en: {
      title: "First Therapy Session",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: First Therapy Session",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "panic-attack-guide": {
    en: {
      title: "Panic Attack Guide",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Panic Attack Guide",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "setting-boundaries": {
    en: {
      title: "Setting Boundaries",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Setting Boundaries",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "grief-processing": {
    en: {
      title: "Grief Processing",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Grief Processing",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "supporting-loved-one": {
    en: {
      title: "Supporting Loved One",
      body: (
        <>
          <p className="lead">This article explores the deep intersections of clinical psychology, AI technology, and the unique mental health landscape of Lebanon.</p>
          <h2>Understanding the Context</h2>
          <p>My Hayat is a pre-beta prototype designed around Lebanese Arabic and Arabizi. These educational notes are not a report of clinical outcomes.</p>
          <h2>Why It Matters</h2>
          <p>When mental health tools are designed without cultural specificity, they often fail to connect with the very people they are trying to help. Generic advice like "take a mental health day" doesn't resonate in a collapsing economy where survival is the daily goal.</p>
          <h3>Prototype Design</h3>
          <ul>
            <li><strong>Minimized Exposure:</strong> Reducing harm by gathering context instead of dispensing generic advice.</li>
            <li><strong>Pattern Recognition:</strong> Identifying longitudinal emotional patterns that users might miss.</li>
            <li><strong>Cultural Nuance:</strong> Understanding the weight of Lebanese Arabic idioms.</li>
          </ul>
          <blockquote>"True innovation in mental health tech isn't just about better algorithms; it's about deeper empathy encoded into those algorithms."</blockquote>
          <p>We invite you to explore the rest of the Education Hub to learn more about how we are building a prototype for reflective conversations for the Lebanese community.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Supporting Loved One",
      body: (
        <>
          <p className="lead" dir="rtl">يستكشف هذا المقال التقاطعات بين علم النفس السريري وتكنولوجيا الذكاء الاصطناعي والمشهد الفريد للصحة النفسية في لبنان.</p>
          <h2 dir="rtl">فهم السياق</h2>
          <p dir="rtl">ماي حياة نموذج تجريبي مبكر يركّز على اللهجة اللبنانية والعربيزي. هذه الملاحظات التثقيفية لا تعرض نتائج سريرية.</p>
          <h2 dir="rtl">لماذا هذا مهم</h2>
          <p dir="rtl">عندما يتم تصميم أدوات الصحة النفسية دون خصوصية ثقافية، فإنها تفشل في التواصل مع الأشخاص. النصائح مثل 'خذ يوم إجازة' لا تجد صدى في اقتصاد منهار حيث البقاء هو الهدف.</p>
          <h3 dir="rtl">تصميم النموذج التجريبي</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>تقليل التعرض للأذى:</strong> تقليل الضرر عن طريق جمع السياق بدلاً من نصائح عامة.</li>
            <li><strong>التعرف على الأنماط:</strong> تحديد الأنماط العاطفية التي قد يغفل عنها المستخدمون.</li>
            <li><strong>الفروق الثقافية:</strong> فهم ثقل المصطلحات باللغة العربية اللبنانية.</li>
          </ul>
          <blockquote dir="rtl">"الابتكار الحقيقي في تكنولوجيا الصحة النفسية لا يتعلق فقط بخوارزميات أفضل؛ بل بتعاطف أعمق."</blockquote>
          <p dir="rtl">ندعوك لاستكشاف بقية مركز التعلم لمعرفة المزيد حول كيف نبني نموذجاً أولياً للمحادثات التأملية للمجتمع اللبناني.</p>
        </>
      )
    }
  },
  "aya-story": {
    kind: "illustrative-story",
    en: {
      title: "Aya Story",
      body: (
        <>
          <p className="lead">Community stories highlight the real, lived experiences of people navigating mental health challenges in Lebanon and the diaspora.</p>
          <h2>Their Journey</h2>
          <p>Like many in the community, the journey wasn't linear. The intersecting crises of the economy, post-explosion trauma, and cultural expectations created a heavy burden.</p>
          <blockquote>"I didn't know I needed help until the AI asked me a simple question: 'When was the last time you felt truly rested?' I broke down. That was the beginning of my healing."</blockquote>
          <h3>The Turning Point</h3>
          <p>Finding a space that understood the cultural context—where you don't have to translate your grief or explain what '3a2le 3am bi fakkir' means—made all the difference.</p>
          <ul>
            <li><strong>Validation:</strong> Having feelings acknowledged without judgment.</li>
            <li><strong>Privacy:</strong> Being able to open up without the fear of community stigma ("shou baddon ye7ko el 3alam").</li>
            <li><strong>Growth:</strong> Slowly rebuilding a sense of agency and hope.</li>
          </ul>
          <p>Today, they continue to use My Hayat as a supportive companion alongside professional therapy.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Aya Story",
      body: (
        <>
          <p className="lead" dir="rtl">تسلط قصص المجتمع الضوء على التجارب الحقيقية للأشخاص الذين يواجهون تحديات الصحة النفسية في لبنان والمهجر.</p>
          <h2 dir="rtl">رحلتهم</h2>
          <p dir="rtl">مثل الكثيرين في مجتمعنا، لم تكن الرحلة خطية. لقد شكلت الأزمات المتداخلة للاقتصاد وصدمة ما بعد الانفجار والتوقعات الثقافية عبئاً ثقيلاً.</p>
          <blockquote dir="rtl">"لم أكن أعلم أنني بحاجة إلى المساعدة حتى سألني الذكاء الاصطناعي سؤالاً بسيطاً: 'متى كانت آخر مرة شعرت فيها بالراحة حقاً؟' انهرت بالبكاء. وكانت بداية رحلتي."</blockquote>
          <h3 dir="rtl">نقطة التحول</h3>
          <p dir="rtl">إن العثور على مساحة تفهم السياق الثقافي - حيث لا تضطر إلى ترجمة حزنك أو شرح معنى 'عقلي عم بفكّر' - أحدث فرقاً كبيراً.</p>
          <ul dir="rtl" className="text-right">
            <li><strong>التحقق:</strong> الاعتراف بالمشاعر دون إطلاق أحكام.</li>
            <li><strong>الخصوصية:</strong> القدرة على الانفتاح دون الخوف من وصمة المجتمع ('شو بدون يحكوا العالم').</li>
            <li><strong>النمو:</strong> استعادة الشعور بالقوة والأمل ببطء.</li>
          </ul>
          <p dir="rtl">اليوم، يستمرون في استخدام 'ماي حياة' كرفيق داعم إلى جانب العلاج المهني.</p>
        </>
      )
    }
  },
  "rami-story": {
    kind: "illustrative-story",
    en: {
      title: "Rami Story",
      body: (
        <>
          <p className="lead">Community stories highlight the real, lived experiences of people navigating mental health challenges in Lebanon and the diaspora.</p>
          <h2>Their Journey</h2>
          <p>Like many in the community, the journey wasn't linear. The intersecting crises of the economy, post-explosion trauma, and cultural expectations created a heavy burden.</p>
          <blockquote>"I didn't know I needed help until the AI asked me a simple question: 'When was the last time you felt truly rested?' I broke down. That was the beginning of my healing."</blockquote>
          <h3>The Turning Point</h3>
          <p>Finding a space that understood the cultural context—where you don't have to translate your grief or explain what '3a2le 3am bi fakkir' means—made all the difference.</p>
          <ul>
            <li><strong>Validation:</strong> Having feelings acknowledged without judgment.</li>
            <li><strong>Privacy:</strong> Being able to open up without the fear of community stigma ("shou baddon ye7ko el 3alam").</li>
            <li><strong>Growth:</strong> Slowly rebuilding a sense of agency and hope.</li>
          </ul>
          <p>Today, they continue to use My Hayat as a supportive companion alongside professional therapy.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Rami Story",
      body: (
        <>
          <p className="lead" dir="rtl">تسلط قصص المجتمع الضوء على التجارب الحقيقية للأشخاص الذين يواجهون تحديات الصحة النفسية في لبنان والمهجر.</p>
          <h2 dir="rtl">رحلتهم</h2>
          <p dir="rtl">مثل الكثيرين في مجتمعنا، لم تكن الرحلة خطية. لقد شكلت الأزمات المتداخلة للاقتصاد وصدمة ما بعد الانفجار والتوقعات الثقافية عبئاً ثقيلاً.</p>
          <blockquote dir="rtl">"لم أكن أعلم أنني بحاجة إلى المساعدة حتى سألني الذكاء الاصطناعي سؤالاً بسيطاً: 'متى كانت آخر مرة شعرت فيها بالراحة حقاً؟' انهرت بالبكاء. وكانت بداية رحلتي."</blockquote>
          <h3 dir="rtl">نقطة التحول</h3>
          <p dir="rtl">إن العثور على مساحة تفهم السياق الثقافي - حيث لا تضطر إلى ترجمة حزنك أو شرح معنى 'عقلي عم بفكّر' - أحدث فرقاً كبيراً.</p>
          <ul dir="rtl" className="text-right">
            <li><strong>التحقق:</strong> الاعتراف بالمشاعر دون إطلاق أحكام.</li>
            <li><strong>الخصوصية:</strong> القدرة على الانفتاح دون الخوف من وصمة المجتمع ('شو بدون يحكوا العالم').</li>
            <li><strong>النمو:</strong> استعادة الشعور بالقوة والأمل ببطء.</li>
          </ul>
          <p dir="rtl">اليوم، يستمرون في استخدام 'ماي حياة' كرفيق داعم إلى جانب العلاج المهني.</p>
        </>
      )
    }
  },
  "um-ali-story": {
    kind: "illustrative-story",
    en: {
      title: "Um Ali Story",
      body: (
        <>
          <p className="lead">Community stories highlight the real, lived experiences of people navigating mental health challenges in Lebanon and the diaspora.</p>
          <h2>Their Journey</h2>
          <p>Like many in the community, the journey wasn't linear. The intersecting crises of the economy, post-explosion trauma, and cultural expectations created a heavy burden.</p>
          <blockquote>"I didn't know I needed help until the AI asked me a simple question: 'When was the last time you felt truly rested?' I broke down. That was the beginning of my healing."</blockquote>
          <h3>The Turning Point</h3>
          <p>Finding a space that understood the cultural context—where you don't have to translate your grief or explain what '3a2le 3am bi fakkir' means—made all the difference.</p>
          <ul>
            <li><strong>Validation:</strong> Having feelings acknowledged without judgment.</li>
            <li><strong>Privacy:</strong> Being able to open up without the fear of community stigma ("shou baddon ye7ko el 3alam").</li>
            <li><strong>Growth:</strong> Slowly rebuilding a sense of agency and hope.</li>
          </ul>
          <p>Today, they continue to use My Hayat as a supportive companion alongside professional therapy.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Um Ali Story",
      body: (
        <>
          <p className="lead" dir="rtl">تسلط قصص المجتمع الضوء على التجارب الحقيقية للأشخاص الذين يواجهون تحديات الصحة النفسية في لبنان والمهجر.</p>
          <h2 dir="rtl">رحلتهم</h2>
          <p dir="rtl">مثل الكثيرين في مجتمعنا، لم تكن الرحلة خطية. لقد شكلت الأزمات المتداخلة للاقتصاد وصدمة ما بعد الانفجار والتوقعات الثقافية عبئاً ثقيلاً.</p>
          <blockquote dir="rtl">"لم أكن أعلم أنني بحاجة إلى المساعدة حتى سألني الذكاء الاصطناعي سؤالاً بسيطاً: 'متى كانت آخر مرة شعرت فيها بالراحة حقاً؟' انهرت بالبكاء. وكانت بداية رحلتي."</blockquote>
          <h3 dir="rtl">نقطة التحول</h3>
          <p dir="rtl">إن العثور على مساحة تفهم السياق الثقافي - حيث لا تضطر إلى ترجمة حزنك أو شرح معنى 'عقلي عم بفكّر' - أحدث فرقاً كبيراً.</p>
          <ul dir="rtl" className="text-right">
            <li><strong>التحقق:</strong> الاعتراف بالمشاعر دون إطلاق أحكام.</li>
            <li><strong>الخصوصية:</strong> القدرة على الانفتاح دون الخوف من وصمة المجتمع ('شو بدون يحكوا العالم').</li>
            <li><strong>النمو:</strong> استعادة الشعور بالقوة والأمل ببطء.</li>
          </ul>
          <p dir="rtl">اليوم، يستمرون في استخدام 'ماي حياة' كرفيق داعم إلى جانب العلاج المهني.</p>
        </>
      )
    }
  },
  "samar-story": {
    kind: "illustrative-story",
    en: {
      title: "Samar Story",
      body: (
        <>
          <p className="lead">Community stories highlight the real, lived experiences of people navigating mental health challenges in Lebanon and the diaspora.</p>
          <h2>Their Journey</h2>
          <p>Like many in the community, the journey wasn't linear. The intersecting crises of the economy, post-explosion trauma, and cultural expectations created a heavy burden.</p>
          <blockquote>"I didn't know I needed help until the AI asked me a simple question: 'When was the last time you felt truly rested?' I broke down. That was the beginning of my healing."</blockquote>
          <h3>The Turning Point</h3>
          <p>Finding a space that understood the cultural context—where you don't have to translate your grief or explain what '3a2le 3am bi fakkir' means—made all the difference.</p>
          <ul>
            <li><strong>Validation:</strong> Having feelings acknowledged without judgment.</li>
            <li><strong>Privacy:</strong> Being able to open up without the fear of community stigma ("shou baddon ye7ko el 3alam").</li>
            <li><strong>Growth:</strong> Slowly rebuilding a sense of agency and hope.</li>
          </ul>
          <p>Today, they continue to use My Hayat as a supportive companion alongside professional therapy.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Samar Story",
      body: (
        <>
          <p className="lead" dir="rtl">تسلط قصص المجتمع الضوء على التجارب الحقيقية للأشخاص الذين يواجهون تحديات الصحة النفسية في لبنان والمهجر.</p>
          <h2 dir="rtl">رحلتهم</h2>
          <p dir="rtl">مثل الكثيرين في مجتمعنا، لم تكن الرحلة خطية. لقد شكلت الأزمات المتداخلة للاقتصاد وصدمة ما بعد الانفجار والتوقعات الثقافية عبئاً ثقيلاً.</p>
          <blockquote dir="rtl">"لم أكن أعلم أنني بحاجة إلى المساعدة حتى سألني الذكاء الاصطناعي سؤالاً بسيطاً: 'متى كانت آخر مرة شعرت فيها بالراحة حقاً؟' انهرت بالبكاء. وكانت بداية رحلتي."</blockquote>
          <h3 dir="rtl">نقطة التحول</h3>
          <p dir="rtl">إن العثور على مساحة تفهم السياق الثقافي - حيث لا تضطر إلى ترجمة حزنك أو شرح معنى 'عقلي عم بفكّر' - أحدث فرقاً كبيراً.</p>
          <ul dir="rtl" className="text-right">
            <li><strong>التحقق:</strong> الاعتراف بالمشاعر دون إطلاق أحكام.</li>
            <li><strong>الخصوصية:</strong> القدرة على الانفتاح دون الخوف من وصمة المجتمع ('شو بدون يحكوا العالم').</li>
            <li><strong>النمو:</strong> استعادة الشعور بالقوة والأمل ببطء.</li>
          </ul>
          <p dir="rtl">اليوم، يستمرون في استخدام 'ماي حياة' كرفيق داعم إلى جانب العلاج المهني.</p>
        </>
      )
    }
  },
  "michel-story": {
    kind: "illustrative-story",
    en: {
      title: "Michel Story",
      body: (
        <>
          <p className="lead">Community stories highlight the real, lived experiences of people navigating mental health challenges in Lebanon and the diaspora.</p>
          <h2>Their Journey</h2>
          <p>Like many in the community, the journey wasn't linear. The intersecting crises of the economy, post-explosion trauma, and cultural expectations created a heavy burden.</p>
          <blockquote>"I didn't know I needed help until the AI asked me a simple question: 'When was the last time you felt truly rested?' I broke down. That was the beginning of my healing."</blockquote>
          <h3>The Turning Point</h3>
          <p>Finding a space that understood the cultural context—where you don't have to translate your grief or explain what '3a2le 3am bi fakkir' means—made all the difference.</p>
          <ul>
            <li><strong>Validation:</strong> Having feelings acknowledged without judgment.</li>
            <li><strong>Privacy:</strong> Being able to open up without the fear of community stigma ("shou baddon ye7ko el 3alam").</li>
            <li><strong>Growth:</strong> Slowly rebuilding a sense of agency and hope.</li>
          </ul>
          <p>Today, they continue to use My Hayat as a supportive companion alongside professional therapy.</p>
        </>
      )
    },
    ar: {
      title: "مقال: Michel Story",
      body: (
        <>
          <p className="lead" dir="rtl">تسلط قصص المجتمع الضوء على التجارب الحقيقية للأشخاص الذين يواجهون تحديات الصحة النفسية في لبنان والمهجر.</p>
          <h2 dir="rtl">رحلتهم</h2>
          <p dir="rtl">مثل الكثيرين في مجتمعنا، لم تكن الرحلة خطية. لقد شكلت الأزمات المتداخلة للاقتصاد وصدمة ما بعد الانفجار والتوقعات الثقافية عبئاً ثقيلاً.</p>
          <blockquote dir="rtl">"لم أكن أعلم أنني بحاجة إلى المساعدة حتى سألني الذكاء الاصطناعي سؤالاً بسيطاً: 'متى كانت آخر مرة شعرت فيها بالراحة حقاً؟' انهرت بالبكاء. وكانت بداية رحلتي."</blockquote>
          <h3 dir="rtl">نقطة التحول</h3>
          <p dir="rtl">إن العثور على مساحة تفهم السياق الثقافي - حيث لا تضطر إلى ترجمة حزنك أو شرح معنى 'عقلي عم بفكّر' - أحدث فرقاً كبيراً.</p>
          <ul dir="rtl" className="text-right">
            <li><strong>التحقق:</strong> الاعتراف بالمشاعر دون إطلاق أحكام.</li>
            <li><strong>الخصوصية:</strong> القدرة على الانفتاح دون الخوف من وصمة المجتمع ('شو بدون يحكوا العالم').</li>
            <li><strong>النمو:</strong> استعادة الشعور بالقوة والأمل ببطء.</li>
          </ul>
          <p dir="rtl">اليوم، يستمرون في استخدام 'ماي حياة' كرفيق داعم إلى جانب العلاج المهني.</p>
        </>
      )
    }
  },
  "how-we-train": {
    kind: "design-note",
    en: {
      title: "How We Design the My Hayat Prototype",
      body: (
        <>
          <p className="lead">A look at language guidance, conversation design, and the limits of an early prototype.</p>
          <p>In this prototype, the language guide and the conversation instructions play different roles. One addresses how everyday Lebanese Arabic and Arabizi are written; the other addresses how to ask questions and when to point people toward human support.</p>
        </>
      ),
    },
    ar: {
      title: "كيف نصمّم النسخة التجريبية من ماي حياة؟",
      body: (
        <>
          <p className="lead" dir="rtl">نظرة على الإرشادات اللغوية وتصميم المحادثات وحدود النسخة التجريبية المبكرة.</p>
          <p>في هذا النموذج، يؤدّي الدليل اللغوي وإرشادات المحادثة دورين مختلفين. يتناول الأول طريقة كتابة اللبنانية اليومية والعربيزي، ويتناول الثاني طرح الأسئلة ومتى يكون من المناسب التوجيه إلى دعم بشري.</p>
        </>
      ),
    },
  },
  "minimized-exposure": {
    kind: "design-note",
    en: {
      title: "Why We Start With Questions",
      body: (
        <>
          <p className="lead">A design note on keeping check-ins focused on listening and reflection.</p>
          <p>A short conversation can ask one question at a time and give people a natural place to stop. The design goal is to leave room for reflection without making a longer session the default.</p>
        </>
      ),
    },
    ar: {
      title: "لماذا نبدأ بالأسئلة؟",
      body: (
        <>
          <p className="lead" dir="rtl">ملاحظة حول تصميم محادثات قصيرة تركّز على الإصغاء والتأمل.</p>
          <p>يمكن للمحادثة القصيرة طرح سؤال واحد في كل مرّة وإتاحة فرصة طبيعية للتوقّف. والهدف إفساح المجال للتأمل من دون جعل الجلسة الأطول هي الخيار الافتراضي.</p>
        </>
      ),
    },
  },
  "pattern-recognition": {
    kind: "design-note",
    en: {
      title: "Reflecting on Recurring Patterns",
      body: (
        <>
          <p className="lead">How a reflective prompt can help you think about a recurring concern without treating it as a diagnosis.</p>
          <p>A prompt can invite someone to compare situations in their own words, such as what felt different at home and at work. That is an invitation to reflect, not evidence that the software has identified a clinical pattern.</p>
        </>
      ),
    },
    ar: {
      title: "التأمل في الأنماط المتكرّرة",
      body: (
        <>
          <p className="lead" dir="rtl">كيف يساعدك سؤال تأملي على التفكير في أمر يتكرر، من دون اعتباره تشخيصاً.</p>
          <p>قد يدعو السؤال الشخص إلى مقارنة مواقف بكلماته، مثل ما شعر به في المنزل مقارنةً بالعمل. هذه دعوة إلى التأمل، لا دليل على أن الأداة حدّدت نمطاً سريرياً.</p>
        </>
      ),
    },
  },
  "trust-factor": {
    kind: "design-note",
    en: {
      title: "What Evidence Would Earn Trust?",
      body: (
        <>
          <p className="lead">Why clear limitations and transparent evaluation matter for tools that discuss mental health.</p>
          <p>A transparent evaluation should describe what was tested, how judgments were made, and which questions remain unanswered. Strong claims should point to the evidence behind them so readers can judge the limits for themselves.</p>
        </>
      ),
    },
    ar: {
      title: "ما الأدلة التي تستحق الثقة؟",
      body: (
        <>
          <p className="lead" dir="rtl">أهمية توضيح الحدود وشفافية التقييم في الأدوات التي تتناول الصحة النفسية.</p>
          <p>يوضّح التقييم الشفّاف ما اختُبر وكيف اتُّخذت الأحكام وأي أسئلة ما زالت بلا إجابة. وينبغي ربط الادّعاءات القوية بأدلّتها ليتمكّن القارئ من فهم حدودها.</p>
        </>
      ),
    },
  },
  "perinatal-depression": {
    kind: "design-note",
    en: {
      title: "Design Questions About Perinatal Support",
      body: (
        <>
          <p className="lead">Questions to consider when designing for pregnancy and the months after birth. This is not a My Hayat study or treatment recommendation.</p>
          <p>A design review should ask what information a tool requests, how clearly it explains its limits, and how easily someone can find qualified human support. Answers to those questions are separate from evidence that a tool improves health outcomes.</p>
        </>
      ),
    },
    ar: {
      title: "أسئلة حول تصميم الدعم في فترة الحمل وبعد الولادة",
      body: (
        <>
          <p className="lead" dir="rtl">أسئلة تصميمية حول الحمل والأشهر التي تلي الولادة. هذه ليست دراسة من ماي حياة ولا توصية علاجية.</p>
          <p>ينبغي أن تسأل مراجعة التصميم عن المعلومات التي تطلبها الأداة، ومدى وضوح شرح حدودها، وسهولة الوصول إلى دعم بشري مختصّ. الإجابة عن هذه الأسئلة منفصلة عن إثبات أي تحسّن صحي.</p>
        </>
      ),
    },
  },
  "what-is-rebt": {
    en: {
      title: "What Is Rational Emotive Behavior Therapy (REBT)?",
      body: (
        <>
          <p className="lead">This is an evidence-based CBT resource adapted for My Hayat's Education Hub, based on clinically validated worksheets.</p>
          <h2>Overview</h2>
          <p>Therapy resources are carefully designed to support clinical work and skills development. This resource helps in understanding and practicing key psychological techniques.</p>
          <h3>Key Concepts</h3>
          <ul>
            <li><strong>Self-Awareness:</strong> Recognizing patterns in thoughts and behaviors.</li>
            <li><strong>Practical Application:</strong> Applying techniques in real-world scenarios.</li>
            <li><strong>Consistent Practice:</strong> Building resilience through daily habits.</li>
          </ul>
          <blockquote>"The first step toward change is awareness. The second step is acceptance."</blockquote>
          <h2>Exercises</h2>
          <p>Try applying this framework the next time you encounter a challenging situation. Notice how your response shifts when you use structured techniques instead of automatic reactions.</p>
          <div className="p-6 bg-myhayat-yellow/10 border-2 border-myhayat-yellow rounded-2xl mt-8">
            <h4 className="font-titan text-xl text-myhayat-yellow mb-2">Reflective Prompt</h4>
            <p>What is one small way you can integrate this technique into your routine this week?</p>
          </div>
        </>
      )
    },
    ar: {
      title: "What Is Rational Emotive Behavior Therapy (REBT)? (بالعربية)",
      body: (
        <>
          <p className="lead" dir="rtl">هذا مورد مبني على الأدلة للعلاج المعرفي السلوكي مخصص لمركز التعلم، بناءً على أوراق عمل معتمدة سريرياً.</p>
          <h2 dir="rtl">نظرة عامة</h2>
          <p dir="rtl">تم تصميم الموارد العلاجية بعناية لدعم العمل السريري وتنمية المهارات. يساعد هذا المورد في فهم وممارسة الأساليب النفسية الرئيسية.</p>
          <h3 dir="rtl">المفاهيم الأساسية</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>الوعي الذاتي:</strong> التعرف على أنماط الأفكار والسلوكيات.</li>
            <li><strong>التطبيق العملي:</strong> تطبيق التقنيات في سيناريوهات العالم الحقيقي.</li>
            <li><strong>الممارسة المستمرة:</strong> بناء المرونة من خلال العادات اليومية.</li>
          </ul>
          <blockquote dir="rtl">"الخطوة الأولى نحو التغيير هي الوعي. الخطوة الثانية هي التقبل."</blockquote>
          <h2 dir="rtl">التمارين</h2>
          <p dir="rtl">حاول تطبيق هذا الإطار في المرة القادمة التي تواجه فيها موقفاً صعباً. لاحظ كيف تتغير استجابتك عندما تستخدم تقنيات منظمة بدلاً من ردود الفعل التلقائية.</p>
          <div className="p-6 bg-myhayat-yellow/10 border-2 border-myhayat-yellow rounded-2xl mt-8 text-right" dir="rtl">
            <h4 className="font-titan text-xl text-myhayat-yellow mb-2">سؤال للتأمل</h4>
            <p>ما هي الطريقة البسيطة التي يمكنك من خلالها دمج هذه التقنية في روتينك هذا الأسبوع؟</p>
          </div>
        </>
      )
    }
  },
  "tact-using-pauses-assertively": {
    en: {
      title: "TACT – Using Pauses Assertively",
      body: (
        <>
          <p className="lead">This is an evidence-based CBT resource adapted for My Hayat's Education Hub, based on clinically validated worksheets.</p>
          <h2>Overview</h2>
          <p>Therapy resources are carefully designed to support clinical work and skills development. This resource helps in understanding and practicing key psychological techniques.</p>
          <h3>Key Concepts</h3>
          <ul>
            <li><strong>Self-Awareness:</strong> Recognizing patterns in thoughts and behaviors.</li>
            <li><strong>Practical Application:</strong> Applying techniques in real-world scenarios.</li>
            <li><strong>Consistent Practice:</strong> Building resilience through daily habits.</li>
          </ul>
          <blockquote>"The first step toward change is awareness. The second step is acceptance."</blockquote>
          <h2>Exercises</h2>
          <p>Try applying this framework the next time you encounter a challenging situation. Notice how your response shifts when you use structured techniques instead of automatic reactions.</p>
          <div className="p-6 bg-myhayat-yellow/10 border-2 border-myhayat-yellow rounded-2xl mt-8">
            <h4 className="font-titan text-xl text-myhayat-yellow mb-2">Reflective Prompt</h4>
            <p>What is one small way you can integrate this technique into your routine this week?</p>
          </div>
        </>
      )
    },
    ar: {
      title: "TACT – Using Pauses Assertively (بالعربية)",
      body: (
        <>
          <p className="lead" dir="rtl">هذا مورد مبني على الأدلة للعلاج المعرفي السلوكي مخصص لمركز التعلم، بناءً على أوراق عمل معتمدة سريرياً.</p>
          <h2 dir="rtl">نظرة عامة</h2>
          <p dir="rtl">تم تصميم الموارد العلاجية بعناية لدعم العمل السريري وتنمية المهارات. يساعد هذا المورد في فهم وممارسة الأساليب النفسية الرئيسية.</p>
          <h3 dir="rtl">المفاهيم الأساسية</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>الوعي الذاتي:</strong> التعرف على أنماط الأفكار والسلوكيات.</li>
            <li><strong>التطبيق العملي:</strong> تطبيق التقنيات في سيناريوهات العالم الحقيقي.</li>
            <li><strong>الممارسة المستمرة:</strong> بناء المرونة من خلال العادات اليومية.</li>
          </ul>
          <blockquote dir="rtl">"الخطوة الأولى نحو التغيير هي الوعي. الخطوة الثانية هي التقبل."</blockquote>
          <h2 dir="rtl">التمارين</h2>
          <p dir="rtl">حاول تطبيق هذا الإطار في المرة القادمة التي تواجه فيها موقفاً صعباً. لاحظ كيف تتغير استجابتك عندما تستخدم تقنيات منظمة بدلاً من ردود الفعل التلقائية.</p>
          <div className="p-6 bg-myhayat-yellow/10 border-2 border-myhayat-yellow rounded-2xl mt-8 text-right" dir="rtl">
            <h4 className="font-titan text-xl text-myhayat-yellow mb-2">سؤال للتأمل</h4>
            <p>ما هي الطريقة البسيطة التي يمكنك من خلالها دمج هذه التقنية في روتينك هذا الأسبوع؟</p>
          </div>
        </>
      )
    }
  },
  "what-is-dbt": {
    en: {
      title: "What Is Dialectical Behavior Therapy (DBT)?",
      body: (
        <>
          <p className="lead">This is an evidence-based CBT resource adapted for My Hayat's Education Hub, based on clinically validated worksheets.</p>
          <h2>Overview</h2>
          <p>Therapy resources are carefully designed to support clinical work and skills development. This resource helps in understanding and practicing key psychological techniques.</p>
          <h3>Key Concepts</h3>
          <ul>
            <li><strong>Self-Awareness:</strong> Recognizing patterns in thoughts and behaviors.</li>
            <li><strong>Practical Application:</strong> Applying techniques in real-world scenarios.</li>
            <li><strong>Consistent Practice:</strong> Building resilience through daily habits.</li>
          </ul>
          <blockquote>"The first step toward change is awareness. The second step is acceptance."</blockquote>
          <h2>Exercises</h2>
          <p>Try applying this framework the next time you encounter a challenging situation. Notice how your response shifts when you use structured techniques instead of automatic reactions.</p>
          <div className="p-6 bg-myhayat-yellow/10 border-2 border-myhayat-yellow rounded-2xl mt-8">
            <h4 className="font-titan text-xl text-myhayat-yellow mb-2">Reflective Prompt</h4>
            <p>What is one small way you can integrate this technique into your routine this week?</p>
          </div>
        </>
      )
    },
    ar: {
      title: "What Is Dialectical Behavior Therapy (DBT)? (بالعربية)",
      body: (
        <>
          <p className="lead" dir="rtl">هذا مورد مبني على الأدلة للعلاج المعرفي السلوكي مخصص لمركز التعلم، بناءً على أوراق عمل معتمدة سريرياً.</p>
          <h2 dir="rtl">نظرة عامة</h2>
          <p dir="rtl">تم تصميم الموارد العلاجية بعناية لدعم العمل السريري وتنمية المهارات. يساعد هذا المورد في فهم وممارسة الأساليب النفسية الرئيسية.</p>
          <h3 dir="rtl">المفاهيم الأساسية</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>الوعي الذاتي:</strong> التعرف على أنماط الأفكار والسلوكيات.</li>
            <li><strong>التطبيق العملي:</strong> تطبيق التقنيات في سيناريوهات العالم الحقيقي.</li>
            <li><strong>الممارسة المستمرة:</strong> بناء المرونة من خلال العادات اليومية.</li>
          </ul>
          <blockquote dir="rtl">"الخطوة الأولى نحو التغيير هي الوعي. الخطوة الثانية هي التقبل."</blockquote>
          <h2 dir="rtl">التمارين</h2>
          <p dir="rtl">حاول تطبيق هذا الإطار في المرة القادمة التي تواجه فيها موقفاً صعباً. لاحظ كيف تتغير استجابتك عندما تستخدم تقنيات منظمة بدلاً من ردود الفعل التلقائية.</p>
          <div className="p-6 bg-myhayat-yellow/10 border-2 border-myhayat-yellow rounded-2xl mt-8 text-right" dir="rtl">
            <h4 className="font-titan text-xl text-myhayat-yellow mb-2">سؤال للتأمل</h4>
            <p>ما هي الطريقة البسيطة التي يمكنك من خلالها دمج هذه التقنية في روتينك هذا الأسبوع؟</p>
          </div>
        </>
      )
    }
  },
  "stop-ending-conversations-assertively": {
    en: {
      title: "STOP – Ending Conversations Assertively",
      body: (
        <>
          <p className="lead">This is an evidence-based CBT resource adapted for My Hayat's Education Hub, based on clinically validated worksheets.</p>
          <h2>Overview</h2>
          <p>Therapy resources are carefully designed to support clinical work and skills development. This resource helps in understanding and practicing key psychological techniques.</p>
          <h3>Key Concepts</h3>
          <ul>
            <li><strong>Self-Awareness:</strong> Recognizing patterns in thoughts and behaviors.</li>
            <li><strong>Practical Application:</strong> Applying techniques in real-world scenarios.</li>
            <li><strong>Consistent Practice:</strong> Building resilience through daily habits.</li>
          </ul>
          <blockquote>"The first step toward change is awareness. The second step is acceptance."</blockquote>
          <h2>Exercises</h2>
          <p>Try applying this framework the next time you encounter a challenging situation. Notice how your response shifts when you use structured techniques instead of automatic reactions.</p>
          <div className="p-6 bg-myhayat-yellow/10 border-2 border-myhayat-yellow rounded-2xl mt-8">
            <h4 className="font-titan text-xl text-myhayat-yellow mb-2">Reflective Prompt</h4>
            <p>What is one small way you can integrate this technique into your routine this week?</p>
          </div>
        </>
      )
    },
    ar: {
      title: "STOP – Ending Conversations Assertively (بالعربية)",
      body: (
        <>
          <p className="lead" dir="rtl">هذا مورد مبني على الأدلة للعلاج المعرفي السلوكي مخصص لمركز التعلم، بناءً على أوراق عمل معتمدة سريرياً.</p>
          <h2 dir="rtl">نظرة عامة</h2>
          <p dir="rtl">تم تصميم الموارد العلاجية بعناية لدعم العمل السريري وتنمية المهارات. يساعد هذا المورد في فهم وممارسة الأساليب النفسية الرئيسية.</p>
          <h3 dir="rtl">المفاهيم الأساسية</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>الوعي الذاتي:</strong> التعرف على أنماط الأفكار والسلوكيات.</li>
            <li><strong>التطبيق العملي:</strong> تطبيق التقنيات في سيناريوهات العالم الحقيقي.</li>
            <li><strong>الممارسة المستمرة:</strong> بناء المرونة من خلال العادات اليومية.</li>
          </ul>
          <blockquote dir="rtl">"الخطوة الأولى نحو التغيير هي الوعي. الخطوة الثانية هي التقبل."</blockquote>
          <h2 dir="rtl">التمارين</h2>
          <p dir="rtl">حاول تطبيق هذا الإطار في المرة القادمة التي تواجه فيها موقفاً صعباً. لاحظ كيف تتغير استجابتك عندما تستخدم تقنيات منظمة بدلاً من ردود الفعل التلقائية.</p>
          <div className="p-6 bg-myhayat-yellow/10 border-2 border-myhayat-yellow rounded-2xl mt-8 text-right" dir="rtl">
            <h4 className="font-titan text-xl text-myhayat-yellow mb-2">سؤال للتأمل</h4>
            <p>ما هي الطريقة البسيطة التي يمكنك من خلالها دمج هذه التقنية في روتينك هذا الأسبوع؟</p>
          </div>
        </>
      )
    }
  },
  "lace-using-empathy-assertively": {
    en: {
      title: "LACE – Using Empathy Assertively",
      body: (
        <>
          <p className="lead">This is an evidence-based CBT resource adapted for My Hayat's Education Hub, based on clinically validated worksheets.</p>
          <h2>Overview</h2>
          <p>Therapy resources are carefully designed to support clinical work and skills development. This resource helps in understanding and practicing key psychological techniques.</p>
          <h3>Key Concepts</h3>
          <ul>
            <li><strong>Self-Awareness:</strong> Recognizing patterns in thoughts and behaviors.</li>
            <li><strong>Practical Application:</strong> Applying techniques in real-world scenarios.</li>
            <li><strong>Consistent Practice:</strong> Building resilience through daily habits.</li>
          </ul>
          <blockquote>"The first step toward change is awareness. The second step is acceptance."</blockquote>
          <h2>Exercises</h2>
          <p>Try applying this framework the next time you encounter a challenging situation. Notice how your response shifts when you use structured techniques instead of automatic reactions.</p>
          <div className="p-6 bg-myhayat-yellow/10 border-2 border-myhayat-yellow rounded-2xl mt-8">
            <h4 className="font-titan text-xl text-myhayat-yellow mb-2">Reflective Prompt</h4>
            <p>What is one small way you can integrate this technique into your routine this week?</p>
          </div>
        </>
      )
    },
    ar: {
      title: "LACE – Using Empathy Assertively (بالعربية)",
      body: (
        <>
          <p className="lead" dir="rtl">هذا مورد مبني على الأدلة للعلاج المعرفي السلوكي مخصص لمركز التعلم، بناءً على أوراق عمل معتمدة سريرياً.</p>
          <h2 dir="rtl">نظرة عامة</h2>
          <p dir="rtl">تم تصميم الموارد العلاجية بعناية لدعم العمل السريري وتنمية المهارات. يساعد هذا المورد في فهم وممارسة الأساليب النفسية الرئيسية.</p>
          <h3 dir="rtl">المفاهيم الأساسية</h3>
          <ul dir="rtl" className="text-right">
            <li><strong>الوعي الذاتي:</strong> التعرف على أنماط الأفكار والسلوكيات.</li>
            <li><strong>التطبيق العملي:</strong> تطبيق التقنيات في سيناريوهات العالم الحقيقي.</li>
            <li><strong>الممارسة المستمرة:</strong> بناء المرونة من خلال العادات اليومية.</li>
          </ul>
          <blockquote dir="rtl">"الخطوة الأولى نحو التغيير هي الوعي. الخطوة الثانية هي التقبل."</blockquote>
          <h2 dir="rtl">التمارين</h2>
          <p dir="rtl">حاول تطبيق هذا الإطار في المرة القادمة التي تواجه فيها موقفاً صعباً. لاحظ كيف تتغير استجابتك عندما تستخدم تقنيات منظمة بدلاً من ردود الفعل التلقائية.</p>
          <div className="p-6 bg-myhayat-yellow/10 border-2 border-myhayat-yellow rounded-2xl mt-8 text-right" dir="rtl">
            <h4 className="font-titan text-xl text-myhayat-yellow mb-2">سؤال للتأمل</h4>
            <p>ما هي الطريقة البسيطة التي يمكنك من خلالها دمج هذه التقنية في روتينك هذا الأسبوع؟</p>
          </div>
        </>
      )
    }
  },
};
