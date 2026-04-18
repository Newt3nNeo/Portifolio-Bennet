"use client";

import React from "react";
import { Wifi, Activity, Lock, Cloud, ShieldCheck, Globe, FolderOpen, Mail, Code } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { cardSurface, contentWrap, sectionShell } from "./styles";

function GithubIcon({ size = 18, ...props }: { size?: number } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0.297C5.372 0.297 0 5.67 0 12.297c0 5.292 3.438 9.786 8.205 11.374.6.11.82-.257.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.754-1.333-1.754-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.805 1.305 3.49.997.108-.775.418-1.305.76-1.605-2.665-.303-5.467-1.332-5.467-5.93 0-1.31.467-2.38 1.235-3.22-.123-.303-.535-1.523.116-3.176 0 0 1.008-.323 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.29-1.553 3.295-1.23 3.295-1.23.653 1.653.242 2.873.119 3.176.77.84 1.232 1.91 1.232 3.22 0 4.61-2.807 5.625-5.48 5.92.43.372.815 1.102.815 2.222 0 1.605-.015 2.9-.015 3.293 0 .322.216.694.825.576C20.565 22.08 24 17.588 24 12.297 24 5.67 18.627.297 12 .297z" />
    </svg>
  );
}

type Project = {
  title: string;
  category: string;
  desc: string;
  tech: string[];
  icon: React.ComponentType<{ className?: string; size?: number }>;
  githubUrl?: string;
};

const PROJECTS: Project[] = [
  {
    title: "MailerDome",
    category: "AWS Cloud",
    desc: "Executed a mass email distribution solution using Amazon SES, reducing email sending costs by 12% and achieving 8% improvement in campaign performance.",
    tech: ["AWS Lambda", "AWS Cognito", "DynamoDB", "SES", "CloudWatch", "AWS EC2"],
    icon: Cloud,
    githubUrl: "https://github.com/bennetbvarghese/MailerDome",
  },
  {
    title: "Invisible Ink",
    category: "Steganography",
    desc: "Developed a high-capacity image steganography application using LSB algorithm. Hides up to 1,000 characters in a single image with 99% accuracy.",
    tech: ["Python", "OpenCV", "LSB Algorithm", "Cryptography"],
    icon: Lock,
    githubUrl: "https://github.com/bennetbvarghese/Invisible-Ink",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className={sectionShell}>
      <div className={contentWrap}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center gap-4">
            <FolderOpen className="w-8 h-8 md:w-12 md:h-12 text-emerald-400" />
            Projects
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PROJECTS.map((project, index) => {
            const colorSchemes = [
              'from-teal-500/20 to-emerald-500/5',
              'from-pink-500/20 to-rose-500/5',
              'from-purple-500/20 to-indigo-500/5',
              'from-cyan-500/20 to-blue-500/5',
              'from-emerald-500/20 to-teal-500/5',
              'from-fuchsia-500/20 to-pink-500/5',
            ];
            const colorScheme = colorSchemes[index % colorSchemes.length];
            
            return (
              <div key={project.title} className={`${cardSurface} group relative h-full cursor-default flex-col overflow-hidden rounded-xl p-9 transition-all duration-300 flex`}>
                {/* Dynamic gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colorScheme} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                
                <div className="relative z-10 flex h-full flex-col">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <project.icon
                      size={24}
                      className="text-emerald-400/85 transition-all duration-300 group-hover:scale-110 group-hover:text-emerald-300"
                    />
                    <div className="flex flex-wrap items-center justify-end gap-3">
                      <span className="rounded-full border border-white/[0.12] bg-gradient-to-r from-white/[0.06] to-white/[0.01] px-3 py-1 text-[11px] font-medium text-[#8e96ab] transition-all group-hover:border-white/20 group-hover:text-white/80">
                        {project.category}
                      </span>
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-transparent p-1.5 text-white/45 transition-all hover:border-white/10 hover:text-amber-300/90"
                          aria-label="View repository"
                        >
                          <GithubIcon size={19} />
                        </a>
                      ) : null}
                    </div>
                  </div>
                  <h3 className="mb-3 text-lg font-semibold leading-snug tracking-tight text-white md:text-xl transition-colors group-hover:text-white/95">
                    {project.title}
                  </h3>
                  <p className="mb-6 flex-1 text-[0.95rem] leading-relaxed text-[#8e96ab] transition-colors group-hover:text-white/85">{project.desc}</p>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-indigo-400/15 bg-indigo-500/[0.07] px-2.5 py-1 font-mono text-[11px] text-indigo-200/85 transition-all group-hover:border-indigo-400/35 group-hover:bg-indigo-500/[0.12] group-hover:text-indigo-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
