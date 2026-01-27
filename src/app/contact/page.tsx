"use client";

import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";
import { Clock, Mail, MapPinned, Phone } from "lucide-react";

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
};

function formatPhone(input: string) {
  const d = input.replace(/\D/g, "").slice(0, 10);
  if (!d) return "";
  if (d.length <= 3) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

function isValidPhone(v: string) {
  return /^\(\d{3}\) \d{3}-\d{4}$/.test(v);
}

function isValidEmail(v: string) {
  // simple, good-enough validation
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}
const MapPinnedsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Lunas Tax Group")}`;


export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [modal, setModal] = useState<null | { title: string; body: string }>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});


  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Required";
    if (!form.phone.trim()) nextErrors.phone = "Required";
    if (form.phone.trim() && !isValidPhone(form.phone)) nextErrors.phone = "Use (xxx) xxx-xxxx";
    if (!form.email.trim()) nextErrors.email = "Required";
    if (form.email.trim() && !isValidEmail(form.email)) nextErrors.email = "Invalid email";
    if (!form.subject.trim()) nextErrors.subject = "Required";
    if (!form.message.trim()) nextErrors.message = "Required";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
    const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
    const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

    setSubmitting(true);
    try {
      // If not configured yet, show a truthful placeholder modal.
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
        setModal({
          title: " EmailJS not configured",
          body:
            "Email sending is not set up yet. Add your EmailJS IDs in .env.local to enable sending. No email was sent.",
        });
        return;
      }

      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          // Support both {{from_name}} and {{name}} in the EmailJS template.
          from_name: form.fullName,
          name: form.fullName,
          // Reply-To / From Email
          from_email: form.email,
          reply_to: form.email,
          subject: form.subject,
          message: form.message,
          phone: form.phone,
        },
        { publicKey: PUBLIC_KEY }
      );

      setModal({
        title: "Message sent",
        body: "We will get back to you soon.",
      });

      // Clear form after success
      setForm({ fullName: "", phone: "", email: "", subject: "", message: "" });
      setErrors({});
    } catch (err) {
      setModal({
        title: "Something went wrong",
        body:
          "Sending failed. Check EmailJS configuration and template variables, then try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="pt-4 text-center">
        <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 px-6 py-12 text-center md:px-8 md:py-16">
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-purple-900 md:text-4xl">
          Contact Us
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600 mx-auto">
          Get in touch for any questions or inquiries you might have.
        </p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Info card */}
        <div className="rounded-md border border-neutral-200 p-5">
          <div className="space-y-4 text-sm">
            <div className="flex gap-3 items-start">
              <div className="mt-0.5 rounded-md bg-purple-700 p-2 text-white">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <div className="font-semibold">Phone:</div>
                <div className="text-neutral-700">(209) 470-1134</div>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="mt-0.5 rounded-md bg-purple-700 p-2 text-white">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <div className="font-semibold">Email:</div>
                <div className="text-neutral-700">Lunasgroup1@gmail.com</div>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="mt-0.5 rounded-md bg-purple-700 p-2 text-white">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <div className="font-semibold">Hours:</div>
                <div className="text-neutral-700">9:00 AM - 5:00 PM M-F</div>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="mt-0.5 rounded-md bg-purple-700 p-2 text-white">
                <MapPinned className="h-4 w-4" />
              </div>
              <div>
                <div className="font-semibold">Address:</div>
                <div className="text-neutral-700">
                  2087 Grand Canal Blvd Ste 10 <br />
                  Stockton, CA 95207
                </div>
                <a
                  href={MapPinnedsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-purple-700 underline"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="rounded-md border border-neutral-200 p-5">
          <div className="space-y-4">
            <Field
              label="Full Name *"
              value={form.fullName}
              onChange={(v) => setForm((s) => ({ ...s, fullName: v }))}
              error={errors.fullName}
              placeholder="John Smith"
            />
            <Field
              label="Phone Number *"
              value={form.phone}
              onChange={(v) => setForm((s) => ({ ...s, phone: formatPhone(v) }))}
              error={errors.phone}
              placeholder="(555) 555-5555"
              inputMode="tel"
            />
            <Field
              label="Email Address *"
              value={form.email}
              onChange={(v) => setForm((s) => ({ ...s, email: v }))}
              error={errors.email}
              placeholder="name@example.com"
              inputMode="email"
            />
            <Field
              label="Subject *"
              value={form.subject}
              onChange={(v) => setForm((s) => ({ ...s, subject: v }))}
              error={errors.subject}
              placeholder="Enter a subject"
            />

            <div>
              <label className="text-sm font-medium">Message *</label>
              <textarea
                className="mt-1 w-full rounded-md border border-neutral-300 p-3 text-sm outline-none focus:border-neutral-500"
                rows={5}
                value={form.message}
                onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                placeholder="Type your message here"
              />
              {errors.message && (
                <div className="mt-1 text-xs text-red-600">{errors.message}</div>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-md bg-neutral-800 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-900 disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </section>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" role="dialog" aria-modal="true">
          <button
            className="absolute inset-0 bg-black/40"
            aria-label="Close dialog"
            onClick={() => setModal(null)}
          />
          <div className="relative w-full max-w-md rounded-md bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold">{modal.title}</h2>
            <p className="mt-2 text-sm text-neutral-700">{modal.body}</p>
            <button
              type="button"
              className="mt-5 rounded-md border border-neutral-300 bg-neutral-100 px-4 py-2 text-sm hover:bg-neutral-200"
              onClick={() => setModal(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input
        className="mt-1 w-full rounded-md border border-neutral-300 p-3 text-sm outline-none focus:border-neutral-500"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
      />
      {error && <div className="mt-1 text-xs text-red-600">{error}</div>}
    </div>
  );
}
