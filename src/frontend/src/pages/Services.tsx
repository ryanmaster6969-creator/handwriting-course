import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ClipboardList,
  PenLine,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    Icon: PenLine,
    badge: "Foundation",
    badgeColor: "bg-primary/10 text-primary border-primary/20",
    title: "Cursive Writing",
    tagline: "Beautiful strokes, built to last",
    description:
      "A structured, progressive program that takes children from hesitant print to fluid, confident cursive. Through guided practice and proven techniques, students develop elegant letterforms, consistent rhythm, and the speed needed for academic success.",
    outcomes: [
      "Fluid, connected cursive strokes",
      "Improved writing speed & consistency",
      "Enhanced fine motor control",
      "Greater confidence on paper",
    ],
    duration: "8–12 sessions",
    ageGroup: "Ages 6–14",
  },
  {
    Icon: Brain,
    badge: "Specialist",
    badgeColor: "bg-accent/20 text-amber-700 border-accent/30",
    title: "Special Needs / Dysgraphia Support",
    tagline: "Every child can write with confidence",
    description:
      "Compassionate, evidence-based intervention tailored for children with dysgraphia, ADHD, autism spectrum, or other learning differences that make handwriting challenging. We adapt every technique to the child — building skill, reducing frustration, and restoring confidence one session at a time.",
    outcomes: [
      "Individualised techniques per child",
      "Multi-sensory learning approach",
      "Reduced writing anxiety",
      "Coordination with school educators",
    ],
    duration: "Ongoing / tailored",
    ageGroup: "Ages 5–16",
  },
  {
    Icon: ClipboardList,
    badge: "Academic Edge",
    badgeColor: "bg-primary/10 text-primary border-primary/20",
    title: "Executive Function / Note-taking Skills",
    tagline: "Write faster, think clearer, perform better",
    description:
      "Designed for older students who need to capture information quickly and clearly during lectures, exams, and group discussions. We combine handwriting fluency with organisation strategies and focus techniques to measurably improve academic performance.",
    outcomes: [
      "Faster, cleaner note-taking",
      "Organised thought on paper",
      "Exam-ready handwriting stamina",
      "Focus and attention strategies",
    ],
    duration: "6–10 sessions",
    ageGroup: "Ages 10–18",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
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
    ageGroup,
  } = service;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      data-ocid={`services.item.${index + 1}`}
      className="h-full"
    >
      <Card className="card-elevated h-full flex flex-col hover:shadow-lg transition-smooth group">
        <CardContent className="p-7 flex flex-col flex-1">
          {/* Icon + Badge */}
          <div className="flex items-start justify-between mb-5">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-smooth">
              <Icon className="w-7 h-7 text-primary" />
            </div>
            <Badge
              variant="outline"
              className={`text-xs font-semibold uppercase tracking-wider ${badgeColor}`}
            >
              {badge}
            </Badge>
          </div>

          {/* Title + Tagline */}
          <h2 className="font-display text-2xl font-bold text-foreground mb-1">
            {title}
          </h2>
          <p className="text-sm font-medium text-accent-foreground/70 italic mb-4 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-accent flex-shrink-0" />
            {tagline}
          </p>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed text-sm mb-6">
            {description}
          </p>

          {/* Outcomes */}
          <div className="bg-muted/40 rounded-xl p-5 mb-6 flex-1">
            <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">
              What your child gains
            </p>
            <ul className="space-y-2">
              {outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">
                    {outcome}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Meta + CTA */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span>
                <span className="font-semibold text-foreground">
                  {duration}
                </span>
              </span>
              <span className="text-border">|</span>
              <span>
                <span className="font-semibold text-foreground">
                  {ageGroup}
                </span>
              </span>
            </div>
            <Button
              asChild
              size="sm"
              variant="ghost"
              className="text-primary hover:text-primary hover:bg-primary/10 font-semibold text-xs px-3"
              data-ocid={`services.book_button.${index + 1}`}
            >
              <Link to="/book">
                Book Now <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-muted/30 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge
              variant="outline"
              className="mb-4 text-xs uppercase tracking-widest border-primary/30 text-primary bg-primary/5"
            >
              Our Programs
            </Badge>
            <h1 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Handwriting Programs
              <br />
              <span className="text-primary">Built for Every Child</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Every child writes differently. Our three specialist programs meet
              students exactly where they are — and take them further than they
              thought possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Cards Grid */}
      <section className="bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="services.list"
          >
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-primary/5 border-t border-primary/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
              Not sure which program fits?
            </h2>
            <p className="text-muted-foreground text-base mb-8 max-w-lg mx-auto">
              Tell us about your child and we'll recommend the best fit — no
              pressure, just honest guidance from an expert who cares.
            </p>
            <Button asChild size="lg" data-ocid="services.cta_book_button">
              <Link to="/book">
                Book an Appointment <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
