"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactForm({ initialSubject = "" }: { initialSubject?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "unconfigured" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setResult(null);

    if (name.trim().length < 2) {
      setResult({ type: "error", text: "Please enter your name (at least 2 characters)." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setResult({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (subject.trim().length < 3) {
      setResult({ type: "error", text: "Please enter a subject (at least 3 characters)." });
      return;
    }
    if (message.trim().length < 10) {
      setResult({ type: "error", text: "Please enter a message of at least 10 characters." });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (response.ok && data.ok) {
        setResult({
          type: "success",
          text: data.message || "Your message has been delivered.",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else if (data.configured === false) {
        setResult({
          type: "unconfigured",
          text:
            data.error ||
            "Your input is valid, but live email delivery is not configured yet.",
        });
      } else {
        setResult({
          type: "error",
          text: data.error || "Unable to submit the form. Please check your input.",
        });
      }
    } catch {
      setResult({
        type: "error",
        text: "A network error occurred while submitting the form.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-800">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-slate-800">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-sm font-semibold text-slate-800">
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Software inquiry, internship question, or partnership"
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-800">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your project, timeline, or internship inquiry..."
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      {result && (
        <div
          role="status"
          className={
            result.type === "success"
              ? "flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
              : result.type === "unconfigured"
              ? "flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
              : "flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
          }
        >
          {result.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          ) : (
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          )}
          <div className="space-y-1">
            <p className="font-semibold">
              {result.type === "success"
                ? "Message Delivered"
                : result.type === "unconfigured"
                ? "Delivery Provider Not Connected"
                : "Submission Error"}
            </p>
            <p className="leading-relaxed">{result.text}</p>
          </div>
        </div>
      )}

      <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
        <Send className="h-4 w-4" aria-hidden="true" />
        {submitting ? "Submitting..." : "Send Inquiry"}
      </Button>
    </form>
  );
}
