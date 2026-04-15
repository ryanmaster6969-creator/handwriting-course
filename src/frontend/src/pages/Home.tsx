import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  GraduationCap,
  Heart,
  PenLine,
  Sparkles,
  Star,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: PenLine,
    title: "Cursive Writing Masterclass",
    description:
      "Develop fluid, beautiful cursive handwriting for improved speed and cognitive development.",
    badge: "Most Popular",
  },
  {
    icon: Heart,
    title: "Dysgraphia & Special Needs Support",
    description:
      "Expert, compassionate intervention for children with dysgraphia and learning differences.",
    badge: "Specialist Program",
  },
  {
    icon: BrainCircuit,
    title: "Executive Function & Note-taking",
    description:
      "Enhance organization, focus, and efficient note-taking strategies for academic success.",
    badge: "Academic Edge",
  },
];

const whyMatters = [
  {
    icon: GraduationCap,
    title: "Academic Confidence",
    desc: "Legible handwriting directly improves grades, test scores, and classroom participation.",
  },
  {
    icon: BrainCircuit,
    title: "Cognitive Development",
    desc: "Writing by hand activates neural pathways that boost memory, creativity, and focus.",
  },
  {
    icon: Heart,
    title: "Self-Esteem & Pride",
    desc: "Children who write clearly feel proud of their work — a confidence that extends to all subjects.",
  },
  {
    icon: BookOpen,
    title: "Life-long Skill",
    desc: "Strong handwriting habits formed early persist throughout school, university, and beyond.",
  },
];

const expectations = [
  {
    step: "01",
    title: "Initial Assessment",
    desc: "A personalized evaluation of grip, posture, letter formation, and writing speed to tailor your program.",
  },
  {
    step: "02",
    title: "Structured Sessions",
    desc: "Engaging, structured 45-minute sessions with targeted exercises and real-time feedback.",
  },
  {
    step: "03",
    title: "Progress Tracking",
    desc: "Regular reviews with take-home practice sheets so progress continues between sessions.",
  },
  {
    step: "04",
    title: "Visible Results",
    desc: "Most students see measurable improvement within 6–8 sessions — parents notice too.",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    school: "DPS, Bengaluru",
    text: "My daughter's handwriting transformed completely in just 8 sessions. Her confidence in school has soared!",
    stars: 5,
  },
  {
    name: "Ravi Kumar",
    school: "Inventure Academy",
    text: "The dysgraphia support program was a game-changer for my son. Finally, a specialist who truly understands.",
    stars: 5,
  },
  {
    name: "Ananya Reddy",
    school: "Mallya Aditi International",
    text: "Professional, patient, and incredibly effective. We saw results within weeks — highly recommend.",
    stars: 5,
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="bg-background" data-ocid="hero.section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text side */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge
                variant="secondary"
                className="mb-4 font-body text-xs tracking-wider uppercase"
              >
                Bengaluru's Handwriting Specialist
              </Badge>
              <h1 className="font-display text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight mb-6">
                Unlocking Your Child's Potential,{" "}
                <span className="text-primary">One Stroke</span> at a Time.
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
                Help children and adults develop beautiful, confident
                handwriting through personalized sessions with one dedicated
                expert instructor.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  data-ocid="hero.book_appointment_button"
                >
                  <Link to="/book">
                    Book Appointment <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  data-ocid="hero.learn_more_button"
                >
                  <Link to="/services">Explore Services</Link>
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-8">
                {[
                  "Expert Certified Instructor",
                  "Personalised Programs",
                  "Proven Results",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-xs text-muted-foreground font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Image side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="/assets/generated/instructor-hero.dim_900x700.jpg"
                  alt="Roslin Richel teaching a child handwriting"
                  className="w-full h-[420px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/25 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-card/95 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-border">
                    <p className="font-display font-semibold text-foreground text-sm">
                      Roslin Richel — M.Ed.
                    </p>
                    <p className="text-muted-foreground text-xs mt-0.5">
                      Your Child's Partner in Writing Success
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-accent/20 -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-primary/10 -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Meet the Instructor ──────────────────────────────── */}
      <section
        className="bg-muted/30 border-y border-border"
        data-ocid="instructor.section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Handwriting sample image */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative order-2 lg:order-1"
            >
              <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
                <img
                  src="/assets/generated/handwriting-sample.dim_600x400.jpg"
                  alt="Roslin Richel's handwriting sample"
                  className="w-full h-64 lg:h-80 object-cover"
                />
              </div>
              {/* Gold accent badge */}
              <div className="absolute -bottom-4 -right-4 bg-accent text-accent-foreground rounded-xl px-4 py-2 shadow-md text-xs font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                10+ Years of Experience
              </div>
            </motion.div>

            {/* Instructor bio */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="order-1 lg:order-2"
            >
              <Badge
                variant="secondary"
                className="mb-4 text-xs uppercase tracking-wider"
              >
                Your Dedicated Instructor
              </Badge>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Meet Roslin Richel
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                With a Master's in Education and over a decade of specialised
                handwriting instruction, Roslin brings warmth, patience, and
                deep expertise to every session. She has helped hundreds of
                children across Bengaluru discover the joy of writing clearly
                and confidently.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Certified in dysgraphia intervention and executive function
                coaching, Roslin tailors every program to the child's individual
                pace, strengths, and school demands.
              </p>

              <Separator className="my-5" />

              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    label: "School (Child studies at)",
                    value: "Tailor-listed at booking",
                  },
                  { label: "Program Format", value: "One-on-one, in-person" },
                  { label: "Session Length", value: "45 minutes" },
                  { label: "Location", value: "Dodda Banaswadi, Bengaluru" },
                ].map(({ label, value }) => (
                  <div key={label} className="space-y-0.5">
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                      {label}
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <Button
                asChild
                className="mt-8"
                data-ocid="instructor.book_button"
              >
                <Link to="/book">
                  Book a Session <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Why Handwriting Matters ──────────────────────────── */}
      <section className="bg-background" data-ocid="why.section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
              Why Good Handwriting Matters
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              In a digital age, the ability to write clearly by hand remains a
              powerful advantage — academically, cognitively, and personally.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyMatters.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="card-elevated h-full hover:shadow-md transition-smooth">
                  <CardContent className="p-6 flex flex-col gap-3 h-full">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What to Expect ──────────────────────────────────── */}
      <section
        className="bg-muted/30 border-y border-border"
        data-ocid="expectations.section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
              What to Expect
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              A clear, structured journey from assessment to confident writing.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {expectations.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="card-elevated h-full">
                  <CardContent className="p-6 flex flex-col gap-3 h-full">
                    <span className="font-display text-4xl font-bold text-accent leading-none">
                      {item.step}
                    </span>
                    <h3 className="font-display font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Preview ────────────────────────────────── */}
      <section className="bg-background" data-ocid="services_preview.section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-3">
              Our Specialised Programs
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Tailored handwriting courses to meet the unique needs of every
              child and adult.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <Card className="card-elevated h-full hover:shadow-md transition-smooth group">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 flex-shrink-0">
                      <service.icon className="w-5 h-5 text-primary" />
                    </div>
                    <Badge variant="secondary" className="w-fit mb-3 text-xs">
                      {service.badge}
                    </Badge>
                    <h3 className="font-display font-semibold text-foreground text-lg mb-2">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                      {service.description}
                    </p>
                    <Link
                      to="/services"
                      className="mt-4 text-primary text-sm font-medium hover:underline inline-flex items-center gap-1 transition-smooth group-hover:gap-2"
                      data-ocid={`services_preview.learn_more_${i + 1}_link`}
                    >
                      Learn more <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────── */}
      <section
        className="bg-muted/30 border-y border-border"
        data-ocid="testimonials.section"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              What Parents Say
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Real results from Bengaluru families who've seen the
              transformation firsthand.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card
                  className="card-elevated h-full"
                  data-ocid={`testimonials.item.${i + 1}`}
                >
                  <CardContent className="p-6 flex flex-col gap-3 h-full">
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.stars }, (_, j) => (
                        <Star
                          key={`star-${t.name}-${j}`}
                          className="w-4 h-4 fill-accent text-accent"
                        />
                      ))}
                    </div>
                    <p className="text-foreground/80 text-sm leading-relaxed flex-1 italic">
                      "{t.text}"
                    </p>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        — {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.school}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────────────── */}
      <section className="bg-primary" data-ocid="cta.section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Start Your Child's Journey?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Book a session today and take the first step toward confident,
              beautiful handwriting. You'll receive confirmation right after
              booking.
            </p>
            <Button
              asChild
              size="lg"
              variant="secondary"
              data-ocid="cta.book_appointment_button"
            >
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
