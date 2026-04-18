"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  User,
  MapPin,
  Mail,
  ChevronRight,
  Download,
  Briefcase,
  Send,
  Info,
  ShieldCheck,
  BookOpen,
  Award,
  FileText,
} from "lucide-react";
import SectionHeading from "./SectionHeading";

function GithubIcon({ size = 18, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0.297C5.372 0.297 0 5.67 0 12.297c0 5.292 3.438 9.786 8.205 11.374.6.11.82-.257.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.754-1.333-1.754-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.805 1.305 3.49.997.108-.775.418-1.305.76-1.605-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.467-2.38 1.235-3.22-.123-.303-.535-1.523.116-3.176 0 0 1.008-.323 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.29-1.553 3.295-1.23 3.295-1.23.653 1.653.242 2.873.119 3.176.77.84 1.232 1.91 1.232 3.22 0 4.61-2.807 5.625-5.48 5.92.43.372.815 1.102.815 2.222 0 1.605-.015 2.9-.015 3.293 0 .322.216.694.825.576C20.565 22.08 24 17.588 24 12.297 24 5.67 18.627.297 12 .297z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.48 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zm.03 4.5H0V24h5V8zm7.5 0h-4.99V24H12v-8.2c0-4.4 5.49-4.76 5.49 0V24H22V14.3c0-7.2-7.93-6.95-10.47-3.4V8z" />
    </svg>
  );
}

const socialLinks = [
  { href: "https://www.linkedin.com/in/bennetbvarghese/", label: "LinkedIn", icon: LinkedinIcon },
  { href: "https://github.com/Newt3nNeo", label: "GitHub", icon: GithubIcon },
  { href: "https://medium.com/@newt3n", label: "Medium", icon: BookOpen },
  { href: "https://www.credly.com/users/bennet-binu-varghese/", label: "Credly", icon: Award },
  { href: "https://tryhackme.com/p/Newt3n", label: "TryHackMe", icon: ShieldCheck },
  { href: "https://newt3n.gitbook.io/newt3n", label: "Writeups", icon: FileText },
];
import { cardSurface, contentWrap, sectionShell } from "./styles";
import SecretEmail from "../SecretEmail";

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="about" className={sectionShell}>
      <div className={contentWrap}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center gap-4">
            <Info className="w-8 h-8 md:w-12 md:h-12 text-emerald-400" />
            About Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <motion.div
            className="flex flex-col gap-7"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h3 variants={itemVariants} className="text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl md:leading-[1.08]">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-emerald-600 bg-clip-text text-transparent">
                Bennet Binu Varghese
              </span>
            </motion.h3>
            <motion.p variants={itemVariants} className="text-lg font-medium text-indigo-300/90 md:text-xl">
              Cybersecurity Engineer <span className="mx-2 text-white/25"></span> 
            </motion.p>
            <motion.p variants={itemVariants} className="max-w-xl text-lg leading-relaxed text-[#8e96ab]">
              Specializing in network security, penetration testing, and cloud architecture. Passionate about securing systems and building resilient infrastructure with cloud and advanced security tools.
            </motion.p>
            <motion.div variants={itemVariants} className="mt-2 flex flex-wrap gap-3">
              <a
                href="/resume.pdf"
                download="Bennet_Binu_Varghese_Resume.pdf"
                className="group/btn inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-6 py-3 text-sm font-semibold text-emerald-100 transition-all hover:border-emerald-400/60 hover:bg-gradient-to-r hover:from-emerald-500/30 hover:to-emerald-600/20 hover:shadow-lg hover:shadow-emerald-500/20"
              >
                <Download size={18} className="transition-transform group-hover/btn:-translate-y-1" />
                Resume
              </a>
              <a
                href="#projects"
                className="group/btn inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-400/[0.08] px-6 py-3 text-sm font-semibold text-white/90 transition-all hover:border-indigo-400/50 hover:bg-indigo-400/15 hover:text-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10"
              >
                <Briefcase size={18} className="transition-transform group-hover/btn:scale-110" />
                Projects
              </a>
              <a
                href="#contact"
                className="group/btn inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-6 py-3 text-sm font-semibold text-white/90 transition-all hover:border-cyan-400/50 hover:bg-cyan-400/15 hover:text-cyan-200 hover:shadow-lg hover:shadow-cyan-500/10"
              >
                <Send size={18} className="transition-transform group-hover/btn:translate-x-1" />
                Contact
              </a>
            </motion.div>
            
            <motion.div variants={itemVariants} className="mt-4 flex flex-wrap items-center gap-3">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#8e96ab] transition-all hover:-translate-y-1 hover:border-emerald-400/50 hover:bg-emerald-400/10 hover:text-emerald-300 hover:shadow-[0_0_15px_rgba(52,211,153,0.2)]"
                  aria-label={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="group relative"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Animated gradient background */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/20 via-blue-500/10 to-transparent blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Main card */}
            <div className={`${cardSurface} relative overflow-hidden rounded-2xl backdrop-blur-sm transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-emerald-500/10`}>
              {/* Header with gradient */}
              <div className="relative flex items-center justify-between border-b border-white/[0.08] bg-gradient-to-r from-blue-500/15 to-emerald-500/15 px-8 py-6">
                <div className="flex items-center gap-4">
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-400/80 shadow-lg shadow-rose-400/30 animate-pulse" />
                    <span className="h-3 w-3 rounded-full bg-amber-300/80 shadow-lg shadow-amber-300/30" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/80 shadow-lg shadow-emerald-400/30" />
                  </div>
                  <span className="text-sm font-medium text-white/60">About Me</span>
                </div>
                <div className="text-xs text-white/40">Newt3n</div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Profile Info Cards */}
                <motion.div
                  className="space-y-4"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.08,
                      },
                    },
                  }}
                >
                  {/* Name Card */}
                  <motion.div
                    variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                    className="group/card relative overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500/20 to-emerald-500/5 p-4 transition-all duration-300 hover:from-emerald-500/30 hover:to-emerald-500/10"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />
                    <div className="relative flex items-center gap-4">
                      <User size={20} className="shrink-0 text-emerald-400/80" />
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-white/50">Name</span>
                        <span className="text-lg font-semibold text-white hover:text-emerald-300">Bennet Binu Varghese</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Role Card */}
                  <motion.div
                    variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                    className="group/card relative overflow-hidden rounded-xl bg-gradient-to-r from-indigo-500/20 to-indigo-500/5 p-4 transition-all duration-300 hover:from-indigo-500/30 hover:to-indigo-500/10"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />
                    <div className="relative flex items-center gap-4">
                      <Briefcase size={20} className="shrink-0 text-indigo-400/80" />
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-white/50">Role</span>
                        <span className="text-lg font-semibold text-white hover:text-indigo-300">Cybersecurity Engineer</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Email Card */}
                  <motion.div
                    variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                    className="group/card relative overflow-hidden rounded-xl bg-gradient-to-r from-pink-500/20 to-pink-500/5 p-4 transition-all duration-300 hover:from-pink-500/30 hover:to-pink-500/10"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />
                    <div className="relative flex items-center gap-4">
                      <Mail size={20} className="shrink-0 text-pink-400/80" />
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-white/50">Email</span>
                        <SecretEmail 
                          defaultEmail="bennetbvarghese@gmail.com"
                          secretEmail="newt3nneo@protonmail.com"
                          className="text-lg font-semibold"
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Focus Card */}
                  <motion.div
                    variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }}
                    className="group/card relative overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500/20 to-emerald-500/5 p-4 transition-all duration-300 hover:from-emerald-500/30 hover:to-emerald-500/10"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover/card:opacity-100" />
                    <div className="relative flex items-center gap-4">
                      <ShieldCheck size={20} className="shrink-0 text-emerald-400/80" />
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-white/50">Focus</span>
                        <p className="text-lg font-semibold text-white transition-colors hover:text-emerald-300">
                          Focusing Cloud Security and Blue Teaming
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
