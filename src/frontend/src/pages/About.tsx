import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import { Award, BookOpen, Heart, Sparkles, Star, Target } from "lucide-react";
import { motion } from "motion/react";

const stats = [
  { number: "10+", label: "Years Teaching" },
  { number: "300+", label: "Children Helped" },
  { number: "3", label: "Specialisations" },
];

const values = [
  {
    icon: Heart,
    title: "Patience & Kindness",
    description:
      "Every child learns at their own pace. Roslin meets each student where they are — never rushing, always encouraging.",
  },
  {
    icon: Target,
    title: "Personalised Attention",
    description:
      "No template programs. Each session is tailored to the child's unique strengths, challenges, and learning style.",
  },
  {
    icon: Award,
    title: "Proven Methods",
    description:
      "Techniques grounded in occupational therapy research and cognitive science, refined through hundreds of real students.",
  },
  {
    icon: Sparkles,
    title: "Celebrating Progress",
    description:
      "Every improved letter, every confident stroke is a win worth celebrating. Small wins build big confidence.",
  },
];

const philosophy = [
  {
    icon: BookOpen,
    heading: "Handwriting is a Life Skill",
    body: "In a world of keyboards, handwriting remains the most personal form of communication. It builds fine motor skills, boosts memory retention, and gives children a tool they'll use for their entire lives — from classroom notes to heartfelt cards.",
  },
  {
    icon: Star,
    heading: "Confidence Follows Competence",
    body: "When a child writes clearly and beautifully, they feel proud. That pride spills into the classroom, into their relationships, and into how they see themselves as learners. Handwriting is never just about letters — it's about the child's self-belief.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero — Instructor Profile */}
      <section className="bg-muted/30 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-border">
                <img
                  src="/assets/generated/instructor-roslin.dim_600x700.jpg"
                  alt="Roslin Richel — Handwriting Instructor"
                  className="w-full object-cover object-top"
                  style={{ maxHeight: "480px" }}
                />
                {/* Floating name tag */}
                <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm rounded-xl px-5 py-3 border border-border shadow-md">
                  <p className="font-display font-bold text-foreground text-lg leading-tight">
                    Roslin Richel
                  </p>
                  <p className="text-primary text-sm font-medium">
                    Founder & Lead Instructor — M.Ed.
                  </p>
                </div>
              </div>
              {/* Decorative accent */}
              <div className="absolute -top-3 -right-3 w-20 h-20 rounded-full bg-primary/10 -z-10" />
              <div className="absolute -bottom-4 -left-4 w-28 h-28 rounded-full bg-accent/10 -z-10" />
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              <Badge
                variant="secondary"
                className="mb-4 text-xs uppercase tracking-wider"
              >
                Meet Your Instructor
              </Badge>
              <h1 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                One Child, One Journey,{" "}
                <span className="text-primary">One Pen at a Time.</span>
              </h1>

              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                Roslin Richel discovered her calling when she watched a
                struggling student — unable to hold a pencil without frustration
                — complete their first full page of cursive and break into tears
                of joy. That moment became her mission.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                With a Master's in Education and over a decade of specialist
                experience, Roslin has worked with children across Bengaluru —
                from early learners developing foundational strokes to students
                with dysgraphia who thought beautiful handwriting was simply not
                for them. She proved them wrong, every time.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Her approach blends the structure of evidence-based pedagogy
                with the warmth of a truly caring teacher. No child leaves a
                session without feeling seen, capable, and proud.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-card rounded-xl p-4 text-center border border-border shadow-sm"
                  >
                    <p className="font-display text-3xl font-bold text-primary leading-none">
                      {stat.number}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Handwriting Sample Section */}
      <section className="bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-10"
          >
            <Badge
              variant="secondary"
              className="mb-3 text-xs uppercase tracking-wider"
            >
              Roslin's Handwriting
            </Badge>
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              A Glimpse of the Craft
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Roslin's own handwriting is the first thing students see — a
              living proof of what's possible.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="card-elevated overflow-hidden">
              <CardContent className="p-8 sm:p-10">
                <div className="bg-muted/40 rounded-xl p-6 sm:p-8 text-center relative">
                  {/* Ruled lines decoration */}
                  <div className="absolute inset-x-6 top-1/2 h-px bg-primary/10" />
                  <blockquote className="font-display text-2xl sm:text-3xl text-primary italic leading-relaxed relative z-10">
                    "Beautiful handwriting begins not with the pen,
                    <br />
                    but with the belief that you can."
                  </blockquote>
                  <p className="mt-4 text-sm text-muted-foreground font-medium">
                    — Roslin Richel
                  </p>
                </div>
                <Separator className="my-6" />
                <p className="text-sm text-muted-foreground text-center">
                  Students often tell Roslin that seeing her handwriting
                  inspired them to keep practicing. That's why she writes on
                  every worksheet — by hand.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="bg-muted/30 border-y border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-12"
          >
            <Badge
              variant="secondary"
              className="mb-3 text-xs uppercase tracking-wider"
            >
              Philosophy
            </Badge>
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Why Handwriting Matters
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Roslin's teaching is rooted in a deep conviction — handwriting
              shapes how children think, learn, and feel about themselves.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {philosophy.map((item, i) => (
              <motion.div
                key={item.heading}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <Card className="card-elevated h-full hover:shadow-md transition-smooth">
                  <CardContent className="p-7">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-3">
                      {item.heading}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {item.body}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-12"
          >
            <Badge
              variant="secondary"
              className="mb-3 text-xs uppercase tracking-wider"
            >
              Core Values
            </Badge>
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              What Guides Every Session
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card
                  className="card-elevated h-full hover:shadow-md transition-smooth"
                  data-ocid={`about.value.${i + 1}`}
                >
                  <CardContent className="p-6 flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <value.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground mb-1.5">
                        {value.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-primary-foreground/70 text-sm uppercase tracking-widest mb-3 font-medium">
              Ready to Begin?
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
              Let Roslin Work With Your Child
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto leading-relaxed">
              Book a session today and let Roslin craft a personalised
              handwriting program that builds skill, confidence, and a lifelong
              love of writing.
            </p>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="font-semibold px-8"
              data-ocid="about.cta_book_button"
            >
              <Link to="/book">Book an Appointment</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
