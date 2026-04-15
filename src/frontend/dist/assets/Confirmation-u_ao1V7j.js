import { c as createLucideIcon, ak as useSearch, j as jsxRuntimeExports, ad as Phone, ae as Mail, B as Button, L as Link, P as PenLine } from "./index-JFcKQiZ2.js";
import { m as motion, C as Card, a as CardContent } from "./proxy-CCX8GcOC.js";
import { C as CircleCheck } from "./circle-check-DdmIqtnz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode);
function ConfirmationPage() {
  const search = useSearch({ strict: false });
  const confirmationId = search.id ?? "SJ-PENDING";
  const studentName = search.name ?? "your child";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background min-h-[calc(100vh-128px)] flex items-center justify-center px-4 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.6, type: "spring", damping: 18 },
      className: "w-full max-w-lg",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "card-elevated overflow-hidden",
          "data-ocid": "confirmation.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-accent w-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-8 text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { scale: 0.4, opacity: 0 },
                  animate: { scale: 1, opacity: 1 },
                  transition: {
                    delay: 0.2,
                    duration: 0.5,
                    type: "spring",
                    damping: 14
                  },
                  className: "flex justify-center mb-6",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-accent/15 border-2 border-accent/40 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-12 h-12 text-accent" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        className: "absolute inset-0 rounded-full border-2 border-accent/30",
                        initial: { scale: 1, opacity: 0.8 },
                        animate: { scale: 1.5, opacity: 0 },
                        transition: {
                          delay: 0.5,
                          duration: 1.2,
                          repeat: 1,
                          ease: "easeOut"
                        }
                      }
                    )
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 12 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.35 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground mb-2", children: "Booking Confirmed!" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mb-1", children: [
                      "Your booking has been received.",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: "The instructor will contact you soon." })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mb-6", children: [
                      "Session requested for",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: studentName }),
                      "."
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.div,
                      {
                        initial: { opacity: 0, scale: 0.9 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { delay: 0.5, duration: 0.4 },
                        className: "inline-block mb-8",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-accent/10 border border-accent/30 rounded-xl px-6 py-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent/70 uppercase tracking-wider font-medium mb-1", children: "Confirmation ID" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "font-mono font-bold text-accent text-xl tracking-wide",
                              "data-ocid": "confirmation.confirmation_id",
                              children: confirmationId
                            }
                          )
                        ] })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border border-border rounded-xl p-5 mb-8 text-left", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-3 text-sm", children: "What happens next:" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: [
                        "We'll review your child's details and handwriting sample.",
                        "Our instructor will call you within 24 hours to confirm the session.",
                        "A personalised plan will be shared before your first visit."
                      ].map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex gap-3 items-start", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-xs font-bold flex-shrink-0 mt-0.5", children: i + 1 }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: step })
                      ] }, step)) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-2 justify-center mb-8", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "a",
                        {
                          href: "tel:9686877003",
                          className: "flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth px-3 py-2 rounded-lg hover:bg-muted",
                          "data-ocid": "confirmation.phone_link",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
                            " 9686877003"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "a",
                        {
                          href: "mailto:roslinrich@gmial.com",
                          className: "flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth px-3 py-2 rounded-lg hover:bg-muted",
                          "data-ocid": "confirmation.email_link",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4" }),
                            " roslinrich@gmial.com"
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          asChild: true,
                          variant: "outline",
                          size: "lg",
                          className: "flex-1",
                          "data-ocid": "confirmation.go_home_button",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-4 h-4 mr-2" }),
                            "Back to Home"
                          ] })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          asChild: true,
                          variant: "default",
                          size: "lg",
                          className: "flex-1",
                          "data-ocid": "confirmation.book_another_button",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/book", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-4 h-4 mr-2" }),
                            "Book Another"
                          ] })
                        }
                      )
                    ] })
                  ]
                }
              )
            ] })
          ]
        }
      )
    }
  ) });
}
export {
  ConfirmationPage as default
};
