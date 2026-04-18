"use client";

import React, { useState, useEffect } from "react";
import { Mail, Phone, Send, MapPin, MessageSquare, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { cardSurface, contentWrap, sectionShell } from "./styles";
import SecretEmail from "../SecretEmail";

const CONTACT_EMAIL = "bennetbvarghese@gmail.com";

const fieldClass =
  "rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-white outline-none transition-all placeholder:text-white/25 focus:border-amber-400/35 focus:ring-1 focus:ring-amber-400/15";

const QUOTES = [
  "\"Security is a puzzle — every system leaves clues.\"",
  "\"I don’t just build systems — I secure them.\"",
  "\"True security starts with understanding how systems fail.\"",
  "\"Modern systems demand more than functionality — they demand resilience.\"",
  "\"I learn systems by breaking them.\"",
  "\"My goal is simple: make systems harder to break.\"",
  "\"Break. Understand. Secure.\"",
  "\"Security is not an afterthought — it’s a foundation.\"",
  "\"I secure what others overlook.\"",
  "\"Think like an attacker. Build like an architect.\"",
];

function RotatingQuotes() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % QUOTES.length);
    }, 10000); // 10 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-4 group/item">
      <div className="flex rounded-xl border border-white/[0.07] bg-gradient-to-br from-indigo-500/20 to-indigo-500/5 p-3 text-indigo-300/90 transition-all group-hover/item:border-indigo-400/30 group-hover/item:bg-indigo-500/15 group-hover/item:text-indigo-300">
        <MessageCircle size={20} />
      </div>
      <div className="flex-1 overflow-hidden">
        <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#6b7289] transition-colors group-hover/item:text-white/40">
          About Me
        </span>
        <div className="relative h-[40px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.5 }}
              className="text-white/80 text-sm leading-snug italic absolute w-full"
            >
              {QUOTES[index]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("user_name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("user_email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} <${email}>`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section id="contact" className={sectionShell}>
      <div className={contentWrap}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center gap-4">
            <MessageSquare className="w-8 h-8 md:w-12 md:h-12 text-emerald-400" />
            Get in touch
          </h2>
        </motion.div>
        <motion.div
          className="mt-2 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.45fr]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.2 }}
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className={`${cardSurface} group relative cursor-default flex-col overflow-hidden rounded-xl p-10 transition-all duration-300 flex`}
          >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative z-10">
              <h3 className="mb-3 text-2xl font-semibold tracking-tight text-white md:text-3xl transition-colors group-hover:text-white/95">
                Let&apos;s talk
              </h3>
              <p className="mb-10 leading-relaxed text-[#8e96ab] transition-colors group-hover:text-white/80">
                Share a brief note — your mail app opens prefilled. No server or third-party form
                backend.
              </p>
              <div className="flex flex-col gap-7">
                <div className="flex items-center gap-4 group/item">
                  <div className="flex rounded-xl border border-white/[0.07] bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 p-3 text-emerald-400/90 transition-all group-hover/item:border-emerald-400/30 group-hover/item:bg-emerald-500/15 group-hover/item:text-emerald-300">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.1em] text-[#6b7289] transition-colors group-hover/item:text-white/40">
                      Email
                    </span> 
                    <SecretEmail 
                          defaultEmail="bennetbvarghese@gmail.com"
                          secretEmail="newt3nneo@protonmail.com"
                          className="text-lg font-semibold"
                        />
                  </div>
                </div>
                <RotatingQuotes />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className={`${cardSurface} relative overflow-hidden rounded-xl flex-col transition-all duration-300 flex`}
          >
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 flex flex-col p-10 h-full">
              <form className="flex h-full flex-col gap-5" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-2">
                  <label htmlFor="user_name" className="ml-0.5 text-sm text-[#8e96ab]">
                    Name
                  </label>
                  <input
                    id="user_name"
                    name="user_name"
                    required
                    placeholder="Name"
                    className={fieldClass}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="user_email" className="ml-0.5 text-sm text-[#8e96ab]">
                    Email
                  </label>
                  <input
                    id="user_email"
                    name="user_email"
                    type="email"
                    required
                    placeholder="name@example.com"
                    className={fieldClass}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="ml-0.5 text-sm text-[#8e96ab]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Hello…"
                    className={`${fieldClass} resize-y`}
                  />
                </div>
                <button
                  type="submit"
                  className="mt-auto flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500/90 to-emerald-600/90 py-3.5 text-sm font-semibold text-[#0f1a0f] shadow-[0_8px_28px_-8px_rgba(16,185,129,0.45)] transition-all hover:from-emerald-400 hover:to-emerald-500 hover:shadow-[0_12px_36px_-10px_rgba(16,185,129,0.5)] active:scale-95"
                >
                  Open mail app
                  <Send size={17} />
                </button>
                {status === "sent" ? (
                  <p className="text-center text-sm text-amber-200/80">
                    If nothing opened, copy {CONTACT_EMAIL}.
                  </p>
                ) : null}
              </form>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
