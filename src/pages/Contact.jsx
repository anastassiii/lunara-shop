import React, { useState } from 'react';
import { Mail, Instagram } from 'lucide-react';
import FadeIn from '@/components/shared/FadeIn';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-24 lg:pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <FadeIn className="text-center mb-14 lg:mb-20">
          <span className="text-[11px] uppercase tracking-[0.25em] text-accent block mb-4">
            Get in Touch
          </span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wide mb-4">
            Contact Us
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Have a question or want to share something? We'd love to hear from you.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">
          {/* Form */}
          <FadeIn className="lg:col-span-3">
            {submitted ? (
              <div className="text-center py-16">
                <p className="font-display text-2xl mb-2">Thank you!</p>
                <p className="text-muted-foreground text-sm">We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  placeholder="Name"
                  required
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  className="w-full bg-transparent border border-border px-5 py-4 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/60"
                />
                <input
                  type="email"
                  placeholder="Email"
                  required
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  className="w-full bg-transparent border border-border px-5 py-4 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/60"
                />
                <textarea
                  placeholder="Message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  className="w-full bg-transparent border border-border px-5 py-4 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/60 resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-foreground text-background py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            )}
          </FadeIn>

          {/* Contact Info */}
          <FadeIn delay={0.15} className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.2em] mb-3 font-medium">Email</h4>
                <a href="mailto:hello@lunara.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <Mail className="w-4 h-4" />
                  hello@lunara.com
                </a>
              </div>
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.2em] mb-3 font-medium">Social</h4>
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Instagram className="w-4 h-4" />
                  @lunara.jewelry
                </span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}