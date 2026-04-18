"use client";

import React from "react";
import { BookOpen, GraduationCap, Award } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { cardSurface, contentWrap, sectionShell } from "./styles";

const EDUCATION = [
  {
    degree: "B.Tech – Computer Science & Engineering",
    specialization: "Specialization: Cyber Security and Digital Forensics",
    cgpa: "CGPA: 8.55/10.0",
    university: "Vellore Institute of Technology, India",
    year: "2021 - 2025",
  },
  {
    degree: "Grade XII",
    specialization: "Science with Computer Science",
    cgpa: "CGPA: 9.14/10.0",
    university: "Gulf Asian English School, UAE",
    year: "2020 - 2021",
  },
];

export default function EducationSection() {
  return (
    <section id="education" className={sectionShell}>
      <div className={contentWrap}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center gap-4">
            <GraduationCap className="w-8 h-8 md:w-12 md:h-12 text-emerald-400" />
            Education
          </h2>
        </motion.div>
        <div className="mx-auto mt-2 grid max-w-[560px] justify-center">
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${cardSurface} group relative w-full cursor-default overflow-hidden rounded-xl p-10 transition-all duration-300`}
            >
              {/* Gradient background overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-blue-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative z-10">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <GraduationCap
                      size={32}
                      className="text-indigo-400/90 transition-all duration-300 group-hover:scale-110 group-hover:text-indigo-300"
                    />
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-widest text-white/50">Degree</span>
                      <span className="block text-sm font-medium text-white/70">Academic</span>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/[0.12] bg-gradient-to-r from-indigo-500/20 to-purple-500/10 px-3 py-1 font-mono text-xs text-indigo-200/90 transition-all group-hover:border-indigo-400/30">
                    {edu.year}
                  </span>
                </div>
                <h3 className="mb-2 text-xl font-semibold tracking-tight text-white md:text-2xl transition-colors group-hover:text-indigo-200">
                  {edu.degree}
                </h3>
                <p className="mb-6 text-[0.98rem] text-indigo-200/85 leading-relaxed transition-colors group-hover:text-white/90">{edu.specialization}</p>
                <p className="mt-2 font-medium text-indigo-300">{edu.cgpa}</p>
                <div className="flex items-center gap-3 border-t border-white/[0.08] pt-6 text-[#8e96ab] transition-all group-hover:border-indigo-400/20 group-hover:text-white/80">
                  <BookOpen size={16} className="shrink-0 opacity-70 transition-colors group-hover:text-indigo-400/90" />
                  <span className="transition-colors">{edu.university}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
