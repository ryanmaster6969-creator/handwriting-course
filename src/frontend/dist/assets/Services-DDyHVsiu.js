import { c as createLucideIcon, j as jsxRuntimeExports, P as PenLine, B as Button, L as Link } from "./index-JFcKQiZ2.js";
import { B as Badge } from "./badge-Xtnabozm.js";
import { m as motion, C as Card, a as CardContent } from "./proxy-CCX8GcOC.js";
import { A as ArrowRight } from "./arrow-right-w1Z6nVhg.js";
import { B as BookOpen } from "./book-open-DiFwkgOz.js";
import { C as CircleCheck } from "./circle-check-DdmIqtnz.js";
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
      d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
      key: "l5xja"
    }
  ],
  [
    "path",
    {
      d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
      key: "ep3f8r"
    }
  ],
  ["path", { d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4", key: "1p4c4q" }],
  ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375", key: "tmeiqw" }],
  ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
  ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
  ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396", key: "1qfode" }],
  ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
  ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18", key: "159ez6" }]
];
const Brain = createLucideIcon("brain", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
];
const ClipboardList = createLucideIcon("clipboard-list", __iconNode);
const services = [
  {
    Icon: PenLine,
    badge: "Foundation",
    badgeColor: "bg-primary/10 text-primary border-primary/20",
    title: "Cursive Writing",
    tagline: "Beautiful strokes, built to last",
    description: "A structured, progressive program that takes children from hesitant print to fluid, confident cursive. Through guided practice and proven techniques, students develop elegant letterforms, consistent rhythm, and the speed needed for academic success.",
    outcomes: [
      "Fluid, connected cursive strokes",
      "Improved writing speed & consistency",
      "Enhanced fine motor control",
      "Greater confidence on paper"
    ],
    duration: "8–12 sessions",
    ageGroup: "Ages 6–14"
  },
  {
    Icon: Brain,
    badge: "Specialist",
    badgeColor: "bg-accent/20 text-amber-700 border-accent/30",
    title: "Special Needs / Dysgraphia Support",
    tagline: "Every child can write with confidence",
    description: "Compassionate, evidence-based intervention tailored for children with dysgraphia, ADHD, autism spectrum, or other learning differences that make handwriting challenging. We adapt every technique to the child — building skill, reducing frustration, and restoring confidence one session at a time.",
    outcomes: [
      "Individualised techniques per child",
      "Multi-sensory learning approach",
      "Reduced writing anxiety",
      "Coordination with school educators"
    ],
    duration: "Ongoing / tailored",
    ageGroup: "Ages 5–16"
  },
  {
    Icon: ClipboardList,
    badge: "Academic Edge",
    badgeColor: "bg-primary/10 text-primary border-primary/20",
    title: "Executive Function / Note-taking Skills",
    tagline: "Write faster, think clearer, perform better",
    description: "Designed for older students who need to capture information quickly and clearly during lectures, exams, and group discussions. We combine handwriting fluency with organisation strategies and focus techniques to measurably improve academic performance.",
    outcomes: [
      "Faster, cleaner note-taking",
      "Organised thought on paper",
      "Exam-ready handwriting stamina",
      "Focus and attention strategies"
    ],
    duration: "6–10 sessions",
    ageGroup: "Ages 10–18"
  }
];
function ServiceCard({
  service,
  index
}) {
  const {
    Icon,
    badge,
    badgeColor,
    title,
    tagline,
    description,
    outcomes,
    duration,
    ageGroup
  } = service;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 28 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.5, delay: index * 0.12 },
      "data-ocid": `services.item.${index + 1}`,
      className: "h-full",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated h-full flex flex-col hover:shadow-lg transition-smooth group", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-7 flex flex-col flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-7 h-7 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: `text-xs font-semibold uppercase tracking-wider ${badgeColor}`,
              children: badge
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-1", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-accent-foreground/70 italic mb-4 flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5 text-accent flex-shrink-0" }),
          tagline
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed text-sm mb-6", children: description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-5 mb-6 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground uppercase tracking-wider mb-3", children: "What your child gains" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: outcomes.map((outcome) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary flex-shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: outcome })
          ] }, outcome)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: duration }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "|" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: ageGroup }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              size: "sm",
              variant: "ghost",
              className: "text-primary hover:text-primary hover:bg-primary/10 font-semibold text-xs px-3",
              "data-ocid": `services.book_button.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/book", children: [
                "Book Now ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-1.5 w-3.5 h-3.5" })
              ] })
            }
          )
        ] })
      ] }) })
    }
  );
}
function ServicesPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "mb-4 text-xs uppercase tracking-widest border-primary/30 text-primary bg-primary/5",
              children: "Our Programs"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl lg:text-5xl font-bold text-foreground mb-4", children: [
            "Handwriting Programs",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Built for Every Child" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed", children: "Every child writes differently. Our three specialist programs meet students exactly where they are — and take them further than they thought possible." })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
        "data-ocid": "services.list",
        children: services.map((service, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceCard, { service, index: i }, service.title))
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary/5 border-t border-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl lg:text-4xl font-bold text-foreground mb-3", children: "Not sure which program fits?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base mb-8 max-w-lg mx-auto", children: "Tell us about your child and we'll recommend the best fit — no pressure, just honest guidance from an expert who cares." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "lg", "data-ocid": "services.cta_book_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/book", children: [
            "Book an Appointment ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "ml-2 w-4 h-4" })
          ] }) })
        ]
      }
    ) }) })
  ] });
}
export {
  ServicesPage as default
};
