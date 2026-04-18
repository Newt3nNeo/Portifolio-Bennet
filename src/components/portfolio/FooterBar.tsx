"use client";

import React from "react";
import {
  Award,
  Link,
  ShieldCheck,
  BookOpen,
  FileText,
} from "lucide-react";
import { contentWrap } from "./styles";

function GithubIcon({ size = 18, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 0.297C5.372 0.297 0 5.67 0 12.297c0 5.292 3.438 9.786 8.205 11.374.6.11.82-.257.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.754-1.333-1.754-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.805 1.305 3.49.997.108-.775.418-1.305.76-1.605-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.467-2.38 1.235-3.22-.123-.303-.535-1.523.116-3.176 0 0 1.008-.323 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.29-1.553 3.295-1.23 3.295-1.23.653 1.653.242 2.873.119 3.176.77.84 1.232 1.91 1.232 3.22 0 4.61-2.807 5.625-5.48 5.92.43.372.815 1.102.815 2.222 0 1.605-.015 2.9-.015 3.293 0 .322.216.694.825.576C20.565 22.08 24 17.588 24 12.297 24 5.67 18.627.297 12 .297z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.48 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zm.03 4.5H0V24h5V8zm7.5 0h-4.99V24H12v-8.2c0-4.4 5.49-4.76 5.49 0V24H22V14.3c0-7.2-7.93-6.95-10.47-3.4V8z" />
    </svg>
  );
}

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/bennetbvarghese/",
    label: "LinkedIn", 
    icon: LinkedinIcon,
  },
  {
    href: "https://github.com/Newt3nNeo",
    label: "GitHub",
    icon: GithubIcon,
  },
  {
    href: "https://medium.com/@newt3n",
    label: "Medium",
    icon: BookOpen,
  },
  {
    href: "https://www.credly.com/users/bennet-binu-varghese/",
    label: "Credly",
    icon: Award,
  },
  {
    href: "https://tryhackme.com/p/Newt3n",
    label: "TryHackMe",
    icon: ShieldCheck,
  },
  {
    href: "https://newt3n.gitbook.io/newt3n",
    label: "Writeups",
    icon: FileText,
  },
];

const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function FooterBar() {
  return (
    <footer className="mt-16 w-full border-t border-white/[0.05] bg-[#080910] py-14">
      <div className={`${contentWrap} flex flex-col gap-10`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-xl font-semibold text-white transition hover:text-emerald-300"
          >
            <span className="text-emerald-400">&lt;</span>
            Newt3n.Sec
            <span className="text-emerald-400">/&gt;</span>
          </a>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[#8e96ab]">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-emerald-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-[#8e96ab]">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#8e96ab] transition hover:border-emerald-300/30 hover:bg-emerald-300/10 hover:text-white"
                aria-label={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          <p className="text-sm text-[#8e96ab]">
            © 2026 Bennet Binu Varghese. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
