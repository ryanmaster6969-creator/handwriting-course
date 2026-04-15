import { c as createLucideIcon, j as jsxRuntimeExports, B as Button, L as Link } from "./index-JFcKQiZ2.js";
import { B as Badge } from "./badge-Xtnabozm.js";
import { m as motion, C as Card, a as CardContent } from "./proxy-CCX8GcOC.js";
import { a as Separator, b as Star, H as Heart, S as Sparkles } from "./separator-Cm0qw0DT.js";
import { B as BookOpen } from "./book-open-DiFwkgOz.js";
import "./index-DtU6LQP3.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
];
const Target = createLucideIcon("target", __iconNode);
const stats = [
  { number: "10+", label: "Years Teaching" },
  { number: "300+", label: "Children Helped" },
  { number: "3", label: "Specialisations" }
];
const values = [
  {
    icon: Heart,
    title: "Patience & Kindness",
    description: "Every child learns at their own pace. Roslin meets each student where they are — never rushing, always encouraging."
  },
  {
    icon: Target,
    title: "Personalised Attention",
    description: "No template programs. Each session is tailored to the child's unique strengths, challenges, and learning style."
  },
  {
    icon: Award,
    title: "Proven Methods",
    description: "Techniques grounded in occupational therapy research and cognitive science, refined through hundreds of real students."
  },
  {
    icon: Sparkles,
    title: "Celebrating Progress",
    description: "Every improved letter, every confident stroke is a win worth celebrating. Small wins build big confidence."
  }
];
const philosophy = [
  {
    icon: BookOpen,
    heading: "Handwriting is a Life Skill",
    body: "In a world of keyboards, handwriting remains the most personal form of communication. It builds fine motor skills, boosts memory retention, and gives children a tool they'll use for their entire lives — from classroom notes to heartfelt cards."
  },
  {
    icon: Star,
    heading: "Confidence Follows Competence",
    body: "When a child writes clearly and beautifully, they feel proud. That pride spills into the classroom, into their relationships, and into how they see themselves as learners. Handwriting is never just about letters — it's about the child's self-belief."
  }
];
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-14 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -28 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.65 },
          className: "relative",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden shadow-xl border border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/generated/instructor-roslin.dim_600x700.jpg",
                  alt: "Roslin Richel — Handwriting Instructor",
                  className: "w-full object-cover object-top",
                  style: { maxHeight: "480px" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm rounded-xl px-5 py-3 border border-border shadow-md", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-lg leading-tight", children: "Roslin Richel" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary text-sm font-medium", children: "Founder & Lead Instructor — M.Ed." })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-3 -right-3 w-20 h-20 rounded-full bg-primary/10 -z-10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-4 -left-4 w-28 h-28 rounded-full bg-accent/10 -z-10" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 28 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.65, delay: 0.1 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "mb-4 text-xs uppercase tracking-wider",
                children: "Meet Your Instructor"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight", children: [
              "One Child, One Journey,",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "One Pen at a Time." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg leading-relaxed mb-4", children: "Roslin Richel discovered her calling when she watched a struggling student — unable to hold a pencil without frustration — complete their first full page of cursive and break into tears of joy. That moment became her mission." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-4", children: "With a Master's in Education and over a decade of specialist experience, Roslin has worked with children across Bengaluru — from early learners developing foundational strokes to students with dysgraphia who thought beautiful handwriting was simply not for them. She proved them wrong, every time." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed mb-8", children: "Her approach blends the structure of evidence-based pedagogy with the warmth of a truly caring teacher. No child leaves a session without feeling seen, capable, and proud." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: stats.map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-card rounded-xl p-4 text-center border border-border shadow-sm",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-3xl font-bold text-primary leading-none", children: stat.number }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: stat.label })
                ]
              },
              stat.label
            )) })
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.55 },
          className: "text-center mb-10",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "mb-3 text-xs uppercase tracking-wider",
                children: "Roslin's Handwriting"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-foreground mb-3", children: "A Glimpse of the Craft" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "Roslin's own handwriting is the first thing students see — a living proof of what's possible." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.97 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true },
          transition: { duration: 0.55, delay: 0.1 },
          className: "max-w-2xl mx-auto",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-8 sm:p-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-6 sm:p-8 text-center relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-6 top-1/2 h-px bg-primary/10" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "font-display text-2xl sm:text-3xl text-primary italic leading-relaxed relative z-10", children: [
                '"Beautiful handwriting begins not with the pen,',
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                'but with the belief that you can."'
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-muted-foreground font-medium", children: "— Roslin Richel" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-6" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center", children: "Students often tell Roslin that seeing her handwriting inspired them to keep practicing. That's why she writes on every worksheet — by hand." })
          ] }) })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-y border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.55 },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "mb-3 text-xs uppercase tracking-wider",
                children: "Philosophy"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-foreground mb-3", children: "Why Handwriting Matters" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "Roslin's teaching is rooted in a deep conviction — handwriting shapes how children think, learn, and feel about themselves." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: philosophy.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: i * 0.12 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated h-full hover:shadow-md transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-7", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground mb-3", children: item.heading }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed text-sm", children: item.body })
          ] }) })
        },
        item.heading
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.55 },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "mb-3 text-xs uppercase tracking-wider",
                children: "Core Values"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-foreground mb-3", children: "What Guides Every Session" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-6", children: values.map((value, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: i * 0.1 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "card-elevated h-full hover:shadow-md transition-smooth",
              "data-ocid": `about.value.${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(value.icon, { className: "w-5 h-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1.5", children: value.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: value.description })
                ] })
              ] })
            }
          )
        },
        value.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.55 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/70 text-sm uppercase tracking-widest mb-3 font-medium", children: "Ready to Begin?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl sm:text-4xl font-bold mb-4", children: "Let Roslin Work With Your Child" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 mb-8 max-w-lg mx-auto leading-relaxed", children: "Book a session today and let Roslin craft a personalised handwriting program that builds skill, confidence, and a lifelong love of writing." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              size: "lg",
              variant: "secondary",
              className: "font-semibold px-8",
              "data-ocid": "about.cta_book_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", children: "Book an Appointment" })
            }
          )
        ]
      }
    ) }) })
  ] });
}
export {
  AboutPage as default
};
