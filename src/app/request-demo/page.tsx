"use client";

import type { Metadata } from "next";
import { useState } from "react";
import Link from "next/link";
import { Check, Mail, MessageCircle, Phone } from "lucide-react";
import { MarketingNav } from "@/components/marketing/nav";
import { Footer } from "@/components/marketing/closing";
import { site } from "@/lib/site";

export default function RequestDemoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    schoolName: "",
    role: "",
    studentCount: "",
    state: "",
    purpose: "",
    urgency: "",
    additionalDetails: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call with 3 second delay
    setTimeout(() => {
      console.log("Demo request submitted:", formData);
      setIsSubmitting(false);
      setSubmitted(true);
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-canvas">
        <MarketingNav />
        <main className="flex min-h-[calc(100vh-200px)] items-center justify-center px-5 py-16">
          <div className="w-full max-w-[520px] animate-in fade-in zoom-in duration-500 text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-green-500 to-green-600 shadow-[0_20px_50px_-20px_rgba(34,197,94,0.5)] animate-in zoom-in duration-700" style={{ animationDelay: "200ms" }}>
              <Check className="h-10 w-10 text-white animate-in zoom-in duration-500" strokeWidth={3} style={{ animationDelay: "400ms" }} />
            </div>
            <h1 className="mt-8 text-[2rem] font-extrabold leading-tight tracking-[-0.04em] text-ink animate-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "600ms" }}>
              Request submitted successfully!
            </h1>
            <p className="mt-4 text-[14px] leading-relaxed text-muted animate-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "700ms" }}>
              Thank you for your interest in Eduschol. Our team will review your request and get back
              to you within 24 hours via email or phone.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center animate-in slide-in-from-bottom-4 duration-500" style={{ animationDelay: "800ms" }}>
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-[10px] border-2 border-brand px-6 text-[13px] font-semibold text-brand transition-all hover:bg-brand hover:text-white"
              >
                Back to home
              </Link>
              <a
                href={`https://wa.me/${site.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-line bg-white px-6 text-[13px] font-semibold text-ink transition-all hover:border-brand hover:text-brand"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas">
      <MarketingNav />
      <main className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
          <div className="mb-10 text-center sm:mb-12">
            <Link
              href="/"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-brand"
            >
              ← Back to Eduschol
            </Link>
            <h1 className="mt-6 text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink">
              Ready to transform your
              <br />
              school operations?
            </h1>
            <p className="mx-auto mt-4 max-w-[560px] text-[13px] leading-relaxed text-muted">
              Fill out the form below and we'll help you find the right solution for your school. Our
              team will get back to you within 24 hours.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            {/* Form */}
            <div className="rounded-[20px] border border-line bg-white p-6 shadow-[0_8px_30px_-10px_rgba(35,27,70,0.08)] sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Personal Details */}
                <div>
                  <h2 className="mb-4 text-[15px] font-bold tracking-[-0.01em] text-ink">
                    Personal Details
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-2 block text-[12px] font-semibold text-ink"
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="h-11 w-full rounded-[10px] border border-line bg-canvas px-4 text-[13px] text-ink placeholder:text-muted/50 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-[12px] font-semibold text-ink"
                      >
                        Work Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@school.com"
                        required
                        className="h-11 w-full rounded-[10px] border border-line bg-canvas px-4 text-[13px] text-ink placeholder:text-muted/50 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-[12px] font-semibold text-ink"
                      >
                        Phone Number (WhatsApp preferred)
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+234 ..."
                        required
                        className="h-11 w-full rounded-[10px] border border-line bg-canvas px-4 text-[13px] text-ink placeholder:text-muted/50 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                      />
                    </div>
                  </div>
                </div>

                {/* School Details */}
                <div>
                  <h2 className="mb-4 text-[15px] font-bold tracking-[-0.01em] text-ink">
                    School Details
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="schoolName"
                        className="mb-2 block text-[12px] font-semibold text-ink"
                      >
                        School Name
                      </label>
                      <input
                        type="text"
                        id="schoolName"
                        name="schoolName"
                        value={formData.schoolName}
                        onChange={handleChange}
                        placeholder="St. Mary Academy"
                        required
                        className="h-11 w-full rounded-[10px] border border-line bg-canvas px-4 text-[13px] text-ink placeholder:text-muted/50 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="role"
                          className="mb-2 block text-[12px] font-semibold text-ink"
                        >
                          Your Role
                        </label>
                        <select
                          id="role"
                          name="role"
                          value={formData.role}
                          onChange={handleChange}
                          required
                          className="h-11 w-full rounded-[10px] border border-line bg-canvas px-4 text-[13px] text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                        >
                          <option value="">Select role</option>
                          <option value="Proprietor/Owner">Proprietor/Owner</option>
                          <option value="Head Teacher/Principal">Head Teacher/Principal</option>
                          <option value="Bursar">Bursar</option>
                          <option value="Administrator">Administrator</option>
                          <option value="IT Manager">IT Manager</option>
                          <option value="Teacher">Teacher</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="studentCount"
                          className="mb-2 block text-[12px] font-semibold text-ink"
                        >
                          Estimated Student Count
                        </label>
                        <select
                          id="studentCount"
                          name="studentCount"
                          value={formData.studentCount}
                          onChange={handleChange}
                          required
                          className="h-11 w-full rounded-[10px] border border-line bg-canvas px-4 text-[13px] text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                        >
                          <option value="">Select count</option>
                          <option value="Under 100">Under 100</option>
                          <option value="100-300">100-300</option>
                          <option value="300-500">300-500</option>
                          <option value="500-1000">500-1000</option>
                          <option value="1000+">1000+</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="state"
                        className="mb-2 block text-[12px] font-semibold text-muted"
                      >
                        Location (State) - Optional
                      </label>
                      <input
                        type="text"
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        placeholder="e.g., Lagos"
                        className="h-11 w-full rounded-[10px] border border-line bg-canvas px-4 text-[13px] text-ink placeholder:text-muted/50 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                      />
                    </div>
                  </div>
                </div>

                {/* Enquiry Details */}
                <div>
                  <h2 className="mb-4 text-[15px] font-bold tracking-[-0.01em] text-ink">
                    Enquiry Details
                  </h2>
                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="purpose"
                          className="mb-2 block text-[12px] font-semibold text-ink"
                        >
                          Purpose of Enquiry
                        </label>
                        <select
                          id="purpose"
                          name="purpose"
                          value={formData.purpose}
                          onChange={handleChange}
                          required
                          className="h-11 w-full rounded-[10px] border border-line bg-canvas px-4 text-[13px] text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                        >
                          <option value="">Select purpose</option>
                          <option value="Product Demo">Product Demo</option>
                          <option value="Pricing Inquiry">Pricing Inquiry</option>
                          <option value="Implementation Timeline">Implementation Timeline</option>
                          <option value="Feature Questions">Feature Questions</option>
                          <option value="Migration from Current System">
                            Migration from Current System
                          </option>
                          <option value="General Inquiry">General Inquiry</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="urgency"
                          className="mb-2 block text-[12px] font-semibold text-ink"
                        >
                          Urgency
                        </label>
                        <select
                          id="urgency"
                          name="urgency"
                          value={formData.urgency}
                          onChange={handleChange}
                          required
                          className="h-11 w-full rounded-[10px] border border-line bg-canvas px-4 text-[13px] text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                        >
                          <option value="">Select urgency</option>
                          <option value="Urgent (within 48 hours)">Urgent (within 48 hours)</option>
                          <option value="This week">This week</option>
                          <option value="This month">This month</option>
                          <option value="Just exploring">Just exploring</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="additionalDetails"
                        className="mb-2 block text-[12px] font-semibold text-muted"
                      >
                        Additional Details
                      </label>
                      <textarea
                        id="additionalDetails"
                        name="additionalDetails"
                        value={formData.additionalDetails}
                        onChange={handleChange}
                        placeholder="Tell us more about your needs..."
                        rows={4}
                        className="w-full rounded-[10px] border border-line bg-canvas px-4 py-3 text-[13px] text-ink placeholder:text-muted/50 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 w-full rounded-[10px] bg-brand text-[13px] font-semibold text-white shadow-[0_6px_20px_-8px_rgba(109,40,217,0.6)] transition-all hover:bg-brand-hover active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
                >
                  {isSubmitting ? (
                    <>
                      <span className="inline-flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Sending...
                      </span>
                    </>
                  ) : (
                    "Send Enquiry"
                  )}
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Contact */}
              <div className="rounded-[18px] border border-line bg-white p-6">
                <h3 className="mb-4 text-[14px] font-bold tracking-[-0.01em] text-ink">
                  Quick Contact
                </h3>
                <div className="space-y-3">
                  <a
                    href={`https://wa.me/${site.phone.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-[12px] border border-line bg-canvas p-3 transition-all hover:border-green-500 hover:bg-green-50"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-green-500 text-white">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                        WhatsApp
                      </p>
                      <p className="text-[12px] font-semibold text-ink">Chat with us now</p>
                    </div>
                  </a>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-3 rounded-[12px] border border-line bg-canvas p-3 transition-all hover:border-brand hover:bg-brand/5"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                        Email
                      </p>
                      <p className="text-[12px] font-semibold text-ink">{site.email}</p>
                    </div>
                  </a>
                  {site.phone && (
                    <a
                      href={`tel:${site.phone}`}
                      className="flex items-center gap-3 rounded-[12px] border border-line bg-canvas p-3 transition-all hover:border-brand hover:bg-brand/5"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white">
                        <Phone className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                          Phone
                        </p>
                        <p className="text-[12px] font-semibold text-ink">{site.phone}</p>
                      </div>
                    </a>
                  )}
                </div>
              </div>

              {/* What Happens Next */}
              <div className="rounded-[18px] border border-line bg-gradient-to-br from-brand/[0.03] to-brand/[0.08] p-6">
                <h3 className="mb-5 text-[14px] font-bold tracking-[-0.01em] text-ink">
                  What happens next?
                </h3>
                <div className="space-y-5">
                  <div className="flex gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-[13px] font-bold text-white">
                      1
                    </span>
                    <div>
                      <p className="text-[12.5px] font-bold text-ink">Team Review</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted">
                        Our experts review your enquiry to understand your school's specific needs.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-[13px] font-bold text-white">
                      2
                    </span>
                    <div>
                      <p className="text-[12.5px] font-bold text-ink">Discovery Call</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted">
                        We'll reach out via phone or email within 24 hours to schedule a brief
                        discussion.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand text-[13px] font-bold text-white">
                      3
                    </span>
                    <div>
                      <p className="text-[12.5px] font-bold text-ink">Live Demo</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted">
                        We'll give you a personalized walkthrough of the platform's features.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response Time */}
              <div className="rounded-[18px] border border-green-200 bg-green-50 p-5">
                <p className="text-[12px] font-semibold text-green-900">
                  <span className="mr-2 text-[16px]">⏱️</span>
                  Response Time
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-green-800">
                  We typically respond to all enquiries within one business day. For urgent matters,
                  please use WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
