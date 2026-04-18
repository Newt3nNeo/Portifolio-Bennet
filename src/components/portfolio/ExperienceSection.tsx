"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building, MapPin, Calendar, Briefcase } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { cardSurface, contentWrap, sectionShell } from "./styles";

const EXPERIENCES = [
  {
  title: "AI & Cloud Security Engineer",
  company: "Tata Consultancy Services (TCS)",
  location: "India",
  period: "July 2025 – Present",
  isCurrent: true,
  desc: [
    "Working on AI-driven enterprise solutions focused on automation, intelligent data processing, and secure cloud deployment strategies.",
    "Integrating AI models with cloud infrastructure using Azure services while ensuring scalability, performance, and security compliance.",
    "Implementing cybersecurity best practices for AI workflows, including secure data handling, threat monitoring, and vulnerability mitigation.",
  ],
},
  {
    title: "AWS Solutions Architect Intern",
    company: "Ethnus",
    location: "Bangalore, India",
    period: "September 2023 – December 2023",
    isCurrent: false,
    desc: [
      "Developed and implemented a scalable mass email distribution using AWS services including SES and Lambda, automating email sending processes.",
      "Deployed the solution on AWS EC2 instances, boosting customer sales and improving overall email engagement rates.",
      "Integrated CloudWatch for monitoring and logging, ensuring real-time performance tracking and system health.",
    ],
  },
  {
    title: "Cyber Security Engineer Intern",
    company: "Virtual Testing Foundation",
    location: "Bangalore, India",
    period: "June 2023 – September 2023",
    isCurrent: false,
    desc: [
      "Fortified network security through vulnerability assessments and penetration testing, mitigating top 10 potential security threats.",
      "Identified and documented 2 severe security vulnerabilities, developing mitigation strategies that bolstered security.",
      "Spearheaded proactive threat-hunting initiatives, reducing exposure to advanced cyber threats through continuous monitoring.",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className={sectionShell}>
      <div className={contentWrap}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center gap-4">
            <Briefcase className="w-8 h-8 md:w-12 md:h-12 text-emerald-400" />
            Experience
          </h2>
        </motion.div>
        <div className="mx-auto mt-2 flex max-w-[820px] flex-col gap-8">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.title}
              className="flex w-full gap-8 max-md:flex-col max-md:gap-3"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="flex min-w-5 flex-col items-center max-md:flex-row max-md:gap-4">
                <div
                  className={`mt-2.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-white/25 bg-[#080910] transition-all ${
                    exp.isCurrent
                      ? "border-amber-400/80 shadow-[0_0_0_4px_rgba(251,191,36,0.12)]"
                      : ""
                  }`}
                />
                {index !== EXPERIENCES.length - 1 ? (
                  <div className="mt-2 w-px flex-1 bg-gradient-to-b from-white/12 to-transparent max-md:hidden" />
                ) : null}
              </div>
              <div className={`${cardSurface} group relative flex-1 cursor-default overflow-hidden rounded-xl p-9 max-md:ml-0 transition-all duration-300`}>
                {/* Gradient background overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${
                  exp.isCurrent
                    ? 'from-emerald-500/20 to-emerald-500/5'
                    : index === 1
                    ? 'from-indigo-500/20 to-indigo-500/5'
                    : 'from-cyan-500/20 to-cyan-500/5'
                } opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                
                {/* Shimmer effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                
                <div className="relative z-10">
                  <h3 className="mb-4 text-xl font-semibold tracking-tight text-white md:text-2xl">
                    {exp.title}
                  </h3>
                  <div className="mb-6 flex flex-col gap-2 text-[0.95rem] text-[#8e96ab]">
                    <div className="flex items-center gap-3">
                      <Building size={16} className="shrink-0 text-emerald-400/80" />
                      <span className="font-medium text-white transition-colors group-hover:text-amber-200">{exp.company}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin size={16} className="shrink-0 text-indigo-400/80" />
                      <span className="transition-colors group-hover:text-white/90">{exp.location}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Calendar size={16} className="shrink-0 text-cyan-400/80" />
                      <span className="transition-colors group-hover:text-white/90">{exp.period}</span>
                      {exp.isCurrent ? (
                        <span className="rounded-full border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-amber-200/90 transition-all group-hover:border-amber-400/60 group-hover:bg-amber-400/25">
                          Now
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <div className="mb-6 h-px w-full bg-gradient-to-r from-white/[0.08] to-transparent transition-all group-hover:from-white/[0.15]" />
                  <ul className="m-0 flex list-none flex-col gap-3 p-0">
                    {exp.desc.map((item) => (
                      <li
                        key={item}
                        className="relative pl-5 text-[0.98rem] leading-relaxed text-[#8e96ab] before:absolute before:left-0 before:font-mono before:text-[10px] before:text-emerald-400/50 before:content-['▹'] transition-colors group-hover:text-white/85 group-hover:before:text-emerald-400/80"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
