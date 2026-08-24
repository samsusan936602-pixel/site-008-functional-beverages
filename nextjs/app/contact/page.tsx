"use client";
import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useToast } from "@/components/ui/Toast";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="copper-bar mb-4" />
      <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--navy)] mb-6">Contact Us</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="font-[var(--font-display)] text-xl font-bold text-[var(--navy)] mb-4">Get in touch</h2>
          <p className="text-[var(--text-secondary)] mb-6">Questions about ingredients, shipping, or returns? We respond within 1 business day.</p>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]"><Mail size={16} className="text-[var(--accent)]" /> {siteConfig.email}</div>
            <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]"><Phone size={16} className="text-[var(--accent)]" /> {siteConfig.phone}</div>
            <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]"><MapPin size={16} className="text-[var(--accent)]" /> {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</div>
          </div>
        </div>
        <div>
          {submitted ? (
            <div className="text-center py-8">
              <p className="text-[var(--success)] font-medium mb-2">Message sent!</p>
              <p className="text-sm text-[var(--text-secondary)]">We'll respond within 1 business day.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); showToast("Message sent!"); }} className="space-y-4">
              <input required placeholder="Your name" className="input-brand w-full" />
              <input required type="email" placeholder="Email address" className="input-brand w-full" />
              <input placeholder="Order number (optional)" className="input-brand w-full" />
              <textarea required placeholder="Message" rows={5} className="input-brand w-full resize-none" />
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}