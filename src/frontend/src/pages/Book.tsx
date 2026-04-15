import { ExternalBlob } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSubmitBooking } from "@/hooks/useBackend";
import { useNavigate } from "@tanstack/react-router";
import { FileImage, Mail, MapPin, Phone, Upload, X } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";

interface FormState {
  studentName: string;
  schoolName: string;
  className: string;
  imageFile: File | null;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = {
  studentName: "",
  schoolName: "",
  className: "",
  imageFile: null,
};

export default function BookPage() {
  const navigate = useNavigate();
  const submitBooking = useSubmitBooking();
  const [form, setForm] = useState<FormState>({ ...EMPTY });
  const [errors, setErrors] = useState<FormErrors>({});
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file.");
      return;
    }
    set("imageFile", file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    set("imageFile", null);
    setImagePreview(null);
    setUploadProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.studentName.trim())
      newErrors.studentName = "Student name is required.";
    if (!form.schoolName.trim())
      newErrors.schoolName = "School name is required.";
    if (!form.className.trim()) newErrors.className = "Class is required.";
    if (!form.imageFile)
      newErrors.imageFile = "Please upload a handwriting photo.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      // Convert File to ExternalBlob with upload progress tracking
      const arrayBuffer = await form.imageFile!.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
        setUploadProgress(pct);
      });

      const result = await submitBooking.mutateAsync({
        studentName: form.studentName,
        handwritingImage: blob,
        schoolName: form.schoolName,
        className: form.className,
      });

      navigate({
        to: "/confirmation",
        search: {
          id: result.confirmationId.toString(),
          name: form.studentName,
        },
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      toast.error(msg);
    } finally {
      setUploadProgress(0);
    }
  };

  const isSubmitting = submitBooking.isPending;

  return (
    <>
      {/* Page header */}
      <section className="bg-muted/30 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge
              variant="secondary"
              className="mb-3 text-xs uppercase tracking-wider"
            >
              Get Started
            </Badge>
            <h1 className="font-display text-4xl font-bold text-foreground mb-3">
              Book an Appointment
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Fill in the details below and we'll be in touch to confirm your
              session.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main form */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="card-elevated">
                <CardContent className="p-8">
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-8"
                  >
                    {/* Student Information */}
                    <div>
                      <h2 className="font-display font-semibold text-foreground text-lg mb-4 pb-2 border-b border-border">
                        Student Information
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Student Name */}
                        <div className="space-y-1.5">
                          <Label htmlFor="studentName">Student Name *</Label>
                          <Input
                            id="studentName"
                            placeholder="e.g. Aarav Sharma"
                            value={form.studentName}
                            onChange={(e) => set("studentName", e.target.value)}
                            aria-invalid={!!errors.studentName}
                            data-ocid="book.student_name_input"
                          />
                          {errors.studentName && (
                            <p
                              className="text-destructive text-xs"
                              data-ocid="book.student_name_field_error"
                            >
                              {errors.studentName}
                            </p>
                          )}
                        </div>

                        {/* Class */}
                        <div className="space-y-1.5">
                          <Label htmlFor="className">Class *</Label>
                          <Input
                            id="className"
                            placeholder="e.g. Class 5 or Grade 3"
                            value={form.className}
                            onChange={(e) => set("className", e.target.value)}
                            aria-invalid={!!errors.className}
                            data-ocid="book.class_input"
                          />
                          {errors.className && (
                            <p
                              className="text-destructive text-xs"
                              data-ocid="book.class_field_error"
                            >
                              {errors.className}
                            </p>
                          )}
                        </div>

                        {/* School Name */}
                        <div className="space-y-1.5 sm:col-span-2">
                          <Label htmlFor="schoolName">School Name *</Label>
                          <Input
                            id="schoolName"
                            placeholder="e.g. Greenwood International School"
                            value={form.schoolName}
                            onChange={(e) => set("schoolName", e.target.value)}
                            aria-invalid={!!errors.schoolName}
                            data-ocid="book.school_name_input"
                          />
                          {errors.schoolName && (
                            <p
                              className="text-destructive text-xs"
                              data-ocid="book.school_name_field_error"
                            >
                              {errors.schoolName}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Handwriting Sample */}
                    <div>
                      <h2 className="font-display font-semibold text-foreground text-lg mb-1 pb-2 border-b border-border">
                        Handwriting Sample *
                      </h2>
                      <p className="text-sm text-muted-foreground mt-3 mb-3">
                        Upload a photo of your child's current handwriting so we
                        can assess their needs.
                      </p>

                      {imagePreview ? (
                        <div className="relative w-full rounded-xl overflow-hidden border border-border bg-muted/20">
                          <img
                            src={imagePreview}
                            alt="Handwriting sample preview"
                            className="w-full max-h-52 object-contain p-2"
                          />
                          <button
                            type="button"
                            onClick={removeImage}
                            className="absolute top-2 right-2 p-1.5 rounded-full bg-card border border-border hover:bg-destructive hover:text-destructive-foreground transition-smooth"
                            aria-label="Remove image"
                            data-ocid="book.remove_image_button"
                          >
                            <X className="w-4 h-4" />
                          </button>
                          {isSubmitting && uploadProgress > 0 && (
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-muted">
                              <div
                                className="h-full bg-primary transition-all duration-300"
                                style={{ width: `${uploadProgress}%` }}
                              />
                            </div>
                          )}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className={`w-full border-2 border-dashed rounded-xl p-8 text-center hover:border-primary hover:bg-primary/5 transition-smooth group ${
                            errors.imageFile
                              ? "border-destructive"
                              : "border-border"
                          }`}
                          data-ocid="book.handwriting_upload_dropzone"
                        >
                          <div className="flex flex-col items-center gap-2">
                            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-smooth">
                              <FileImage className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-smooth" />
                            </div>
                            <p className="text-sm text-muted-foreground">
                              <span className="text-primary font-medium">
                                Click to upload
                              </span>{" "}
                              a handwriting photo
                            </p>
                            <p className="text-xs text-muted-foreground">
                              JPG, PNG, WEBP up to 10MB
                            </p>
                          </div>
                        </button>
                      )}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleFileChange}
                        data-ocid="book.handwriting_image_input"
                      />
                      {errors.imageFile && (
                        <p
                          className="text-destructive text-xs mt-1.5"
                          data-ocid="book.image_field_error"
                        >
                          {errors.imageFile}
                        </p>
                      )}
                    </div>

                    {/* Submit */}
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting}
                      data-ocid="book.submit_button"
                    >
                      {isSubmitting ? (
                        <span
                          className="flex items-center gap-2"
                          data-ocid="book.loading_state"
                        >
                          <span className="w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                          {uploadProgress > 0
                            ? `Uploading… ${uploadProgress}%`
                            : "Submitting…"}
                        </span>
                      ) : (
                        <>
                          <Upload className="w-4 h-4 mr-2" />
                          Book My Appointment
                        </>
                      )}
                    </Button>

                    {submitBooking.isError && (
                      <p
                        className="text-destructive text-sm text-center"
                        data-ocid="book.error_state"
                      >
                        {submitBooking.error.message}
                      </p>
                    )}
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              className="space-y-5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="card-elevated">
                <CardContent className="p-6">
                  <h3 className="font-display font-semibold text-foreground mb-4">
                    Contact Us
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-4 h-4 text-primary" />
                      </div>
                      <a
                        href="tel:9686877003"
                        className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                      >
                        9686877003
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-4 h-4 text-primary" />
                      </div>
                      <a
                        href="mailto:roslinrich@gmial.com"
                        className="text-sm text-muted-foreground hover:text-primary transition-smooth break-all"
                      >
                        roslinrich@gmial.com
                      </a>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4 text-primary" />
                      </div>
                      <address className="text-sm text-muted-foreground not-italic leading-relaxed">
                        15/1, 8th Main A Cross Rd,
                        <br />
                        Green Park Layout,
                        <br />
                        Dodda Banaswadi, Bengaluru
                      </address>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card
                className="card-elevated border-primary/20"
                style={{
                  background:
                    "color-mix(in oklch, var(--primary) 4%, transparent)",
                }}
              >
                <CardContent className="p-6">
                  <h3 className="font-display font-semibold text-foreground mb-3">
                    What happens next?
                  </h3>
                  <ol className="space-y-3">
                    {[
                      "You submit this form.",
                      "We review your child's details & handwriting.",
                      "We call you within 24 hours to confirm your session.",
                      "Your child begins their journey!",
                    ].map((step, i) => (
                      <li key={step} className="flex gap-3 items-start">
                        <span className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
