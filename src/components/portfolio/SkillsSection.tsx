"use client";

import React from "react";
import { Code2, Terminal, Zap, Shield, Database, Search, Eye, Users, Brain, MessageSquare } from "lucide-react";
import { FaPython, FaNodeJs, FaAws, FaDocker, FaLinux, FaGithub, FaMicrosoft } from "react-icons/fa";
import { SiExpress, SiJavascript, SiMongodb, SiMysql, SiKalilinux, SiSplunk, SiGnubash } from "react-icons/si";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { cardSurface, contentWrap, sectionShell } from "./styles";

const SKILLS = [
  {
    category: "Cybersecurity",
    icon: Shield,
    skills: [
      { name: "Penetration Testing", icon: <SiKalilinux size={14} /> },
      { name: "Network Security", icon: <Shield size={14} /> },
      { name: "SIEM Tools", icon: <SiSplunk size={14} /> },
      { name: "Vulnerability Assessment", icon: <Search size={14} /> },
      { name: "Threat Hunting", icon: <Eye size={14} /> } 
    ],
  },
  {
    category: "Languages & Scripting",
    icon: Code2,
    skills: [
      { name: "Python", icon: <FaPython size={14} /> },
      { name: "Node.js", icon: <FaNodeJs size={14} /> },
      { name: "JavaScript", icon: <SiJavascript size={14} /> },
      { name: "Bash", icon: <SiGnubash size={14} /> },
    ],
  },
  {
    category: "Cloud Security & Tools",
    icon: Terminal,
    skills: [
      { name: "Azure", icon: <FaMicrosoft size={14} /> },
      { name: "AWS Services", icon: <FaAws size={14} /> },
      { name: "Linux", icon: <FaLinux size={14} /> },
      { name: "Git", icon: <FaGithub size={14} /> },
      { name: "Docker", icon: <FaDocker size={14} /> }
    ],
  },
  {
    category: "Soft Skills",
    icon: Users,
    skills: [
      { name: "Communication", icon: <MessageSquare size={14} /> },
      { name: "Problem Solving", icon: <Brain size={14} /> },
      { name: "Leadership", icon: <Users size={14} /> },
      { name: "Adaptability", icon: <Zap size={14} /> }
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className={sectionShell}>
      <div className={contentWrap}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center gap-4">
            <Zap className="w-8 h-8 md:w-12 md:h-12 text-emerald-400" />
            Skills
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {SKILLS.map((block, index) => {
            const colorSchemes = [
              { gradient: 'from-emerald-500/20 to-teal-500/5', iconColor: 'text-emerald-400/90', hoverIcon: 'group-hover:text-emerald-300' },
              { gradient: 'from-indigo-500/20 to-purple-500/5', iconColor: 'text-indigo-400/90', hoverIcon: 'group-hover:text-indigo-300' },
              { gradient: 'from-cyan-500/20 to-blue-500/5', iconColor: 'text-cyan-400/90', hoverIcon: 'group-hover:text-cyan-300' },
              { gradient: 'from-emerald-500/20 to-teal-500/5', iconColor: 'text-emerald-400/90', hoverIcon: 'group-hover:text-emerald-300' },
            ];
            const scheme = colorSchemes[index % colorSchemes.length];
            
            return (
              <motion.div
                key={block.category}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`${cardSurface} group relative cursor-default flex-col gap-6 overflow-hidden rounded-2xl p-9 transition-all duration-300 flex h-full hover:scale-[1.02]`}
              >
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${scheme.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                
                {/* Glow effect */}
                <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-white/10 to-transparent opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-100 -z-10" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 border-b border-white/[0.06] pb-5 transition-all group-hover:border-white/[0.15]">
                    <div className={`p-2.5 rounded-lg bg-gradient-to-br ${scheme.gradient} transition-all duration-300`}>
                      <block.icon
                        size={24}
                        strokeWidth={1.5}
                        className={`${scheme.iconColor} transition-all duration-300 group-hover:scale-110 ${scheme.hoverIcon}`}
                      />
                    </div>
                    <h3 className="m-0 text-base font-semibold tracking-tight text-white transition-colors group-hover:text-white/95">
                      {block.category}
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-3 mt-6">
                    {block.skills.map((s, i) => (
                      <motion.li 
                        key={s.name} 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: (index * 0.1) + (i * 0.05) }}
                        className="flex items-center gap-3 text-[0.95rem] text-[#8e96ab] transition-colors group-hover:text-white/88"
                      >
                        <span className={`flex items-center justify-center transition-all duration-300 ${scheme.iconColor.replace('400', '300')}`}>
                          {s.icon}
                        </span>
                        <span className="transition-colors">{s.name}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
