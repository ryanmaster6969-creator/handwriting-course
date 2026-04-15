import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link, useSearch } from "@tanstack/react-router";
import { CheckCircle2, Home, Mail, PenLine, Phone } from "lucide-react";
import { motion } from "motion/react";

export default function ConfirmationPage() {
  const search = useSearch({ strict: false }) as { id?: string; name?: string };
  const confirmationId = search.id ?? "SJ-PENDING";
  const studentName = search.name ?? "your child";

  return (
    <section className="bg-background min-h-[calc(100vh-128px)] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: "spring", damping: 18 }}
        className="w-full max-w-lg"
      >
        <Card
          className="card-elevated overflow-hidden"
          data-ocid="confirmation.card"
        >
          {/* Gold accent bar at top */}
          <div className="h-2 bg-accent w-full" />

          <CardContent className="p-8 text-center">
            {/* Animated success icon with gold ring */}
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.2,
                duration: 0.5,
                type: "spring",
                damping: 14,
              }}
              className="flex justify-center mb-6"
            >
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-accent/15 border-2 border-accent/40 flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-accent" />
                </div>
                {/* Pulse ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-accent/30"
                  initial={{ scale: 1, opacity: 0.8 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  transition={{
                    delay: 0.5,
                    duration: 1.2,
                    repeat: 1,
                    ease: "easeOut",
                  }}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <h1 className="font-display text-3xl font-bold text-foreground mb-2">
                Booking Confirmed!
              </h1>
              <p className="text-muted-foreground mb-1">
                Your booking has been received.{" "}
                <span className="text-foreground font-medium">
                  The instructor will contact you soon.
                </span>
              </p>
              <p className="text-muted-foreground mb-6">
                Session requested for{" "}
                <span className="font-semibold text-foreground">
                  {studentName}
                </span>
                .
              </p>

              {/* Confirmation ID — gold badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="inline-block mb-8"
              >
                <div className="bg-accent/10 border border-accent/30 rounded-xl px-6 py-3">
                  <p className="text-xs text-accent/70 uppercase tracking-wider font-medium mb-1">
                    Confirmation ID
                  </p>
                  <p
                    className="font-mono font-bold text-accent text-xl tracking-wide"
                    data-ocid="confirmation.confirmation_id"
                  >
                    {confirmationId}
                  </p>
                </div>
              </motion.div>

              {/* Next steps */}
              <div className="bg-muted/40 border border-border rounded-xl p-5 mb-8 text-left">
                <h3 className="font-display font-semibold text-foreground mb-3 text-sm">
                  What happens next:
                </h3>
                <ul className="space-y-2.5">
                  {[
                    "We'll review your child's details and handwriting sample.",
                    "Our instructor will call you within 24 hours to confirm the session.",
                    "A personalised plan will be shared before your first visit.",
                  ].map((step, i) => (
                    <li key={step} className="flex gap-3 items-start">
                      <span className="w-5 h-5 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-xs font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {step}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact quick-links */}
              <div className="flex flex-col sm:flex-row gap-2 justify-center mb-8">
                <a
                  href="tel:9686877003"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth px-3 py-2 rounded-lg hover:bg-muted"
                  data-ocid="confirmation.phone_link"
                >
                  <Phone className="w-4 h-4" /> 9686877003
                </a>
                <a
                  href="mailto:roslinrich@gmial.com"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth px-3 py-2 rounded-lg hover:bg-muted"
                  data-ocid="confirmation.email_link"
                >
                  <Mail className="w-4 h-4" /> roslinrich@gmial.com
                </a>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="flex-1"
                  data-ocid="confirmation.go_home_button"
                >
                  <Link to="/">
                    <Home className="w-4 h-4 mr-2" />
                    Back to Home
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="default"
                  size="lg"
                  className="flex-1"
                  data-ocid="confirmation.book_another_button"
                >
                  <Link to="/book">
                    <PenLine className="w-4 h-4 mr-2" />
                    Book Another
                  </Link>
                </Button>
              </div>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}
