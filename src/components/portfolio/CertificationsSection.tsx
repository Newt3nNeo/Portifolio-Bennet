"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { cardSurface, contentWrap, sectionShell } from "./styles";

const certifications = [
    {
        name: "CompTIA Security +",
        issuer: "CompTIA",
        year: "2026",
        logo: "comptia_logo.jpg",
        transparentBg: true
    },
    {
        name: "Certified in Cybersecurity (CC)",
        issuer: "ISC2",
        year: "2026",
        logo: "isc2.jpg",
        transparentBg: true
    },
    {
        name: "HTB Certified Junior Cybersecurity Associate (HTB CJCA)",
        issuer: "HTB",
        year: "2026",
        logo: "hackthebox_logo.jpg",
        transparentBg: true
    },
    {
        name: "Certified Red Team Analyst (CRTA)",
        issuer: "Cyberwarfare Labs",
        year: "2026",
        logo: "cyberwarfarelabs_logo.jpg",
        transparentBg: true
    },
    {
        name: "Security Analyst Level 1 (SAL1) Certification",
        issuer: "Try Hack Me",
        year: "2026",
        logo: "tryhackme_logo.jpg",
        transparentBg: true
    },
    {
        name: "Microsoft Certified: Azure Security Engineer Associate",
        issuer: "Microsoft",
        year: "2025",
        logo: "microsoft_logo.jpg",
        transparentBg: true
    },
    {
        name: "Microsoft Certified: Security Operations Analyst Associate",
        issuer: "Microsoft",
        year: "2025",
        logo: "microsoft_logo.jpg",
        transparentBg: true
    },
    {
        name: "AWS Certified Solutions Architect - Associate",
        issuer: "Amazon Web Services",
        year: "2024",
        logo: "amazon_web_services_logo.jpg",
        transparentBg: true
    },
    {
        name: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        year: "2023",
        logo: "amazon_web_services_logo.jpg",
        transparentBg: true
    },
    {
        name: "Certified Ethical Hacker (CEH)",
        issuer: "EC-Council",
        year: "2023",
        logo: "ec-council.jpg",
        transparentBg: true
    },


];

export default function Certifications() {
    return (
        <section id="certifications" className={sectionShell}>
            <div className={contentWrap}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-6"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center gap-4">
                        <Award className="w-8 h-8 md:w-12 md:h-12 text-emerald-400" />
                        Certifications
                    </h2>
                    <p className="max-w-2xl text-[#8e96ab]">
                        Professional credentials that validate my knowledge and dedication to industry standards.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.08 }}
                            className={`${cardSurface} group relative flex items-center gap-4 p-6 overflow-hidden`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-slate-900/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                            <div className="relative z-10 flex h-full items-center gap-4">
                                <div className={`w-14 h-14 rounded-full p-2 flex items-center justify-center overflow-hidden shrink-0 ${
                                    // @ts-ignore
                                    cert.transparentBg ? 'bg-white/5' : 'bg-white'
                                    }`}>
                                    <img
                                        src={cert.logo}
                                        alt={`${cert.issuer} logo`}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <div className="min-w-0">
                                    <h3 className="text-xl font-semibold leading-tight text-white">
                                        {cert.name}
                                    </h3>
                                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#8e96ab]">
                                        <span>{cert.issuer}</span>
                                        <span className="text-xs uppercase tracking-[0.18em] text-white/40">{cert.year}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
