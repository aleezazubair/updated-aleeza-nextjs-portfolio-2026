"use client";
import { useEffect, useRef, useState } from "react";
import { Figma, Users, BarChart3, Palette, MessageSquare, Brain, Globe, Target } from "lucide-react";
import { motion } from "framer-motion";

const skillCategories = [
    {
        title: "UI/UX Design",
        icon: <Palette size={22} />,
        color: "#9333ea",
        skills: [
            { name: "Figma & Prototyping", level: 80 },
            { name: "User Research", level: 75 },
            { name: "Wireframing", level: 85 },
            { name: "Visual Design", level: 82 },
        ],
    },
    {
        title: "HR & People Management",
        icon: <Users size={22} />,
        color: "#ec4899",
        skills: [
            { name: "Talent Acquisition", level: 90 },
            { name: "Onboarding Systems", level: 88 },
            { name: "Organizational Behavior", level: 85 },
            { name: "Team Leadership", level: 92 },
        ],
    },
    {
        title: "Social Media & Marketing",
        icon: <BarChart3 size={22} />,
        color: "#06b6d4",
        skills: [
            { name: "Content Strategy", level: 95 },
            { name: "Campaign Management", level: 90 },
            { name: "Analytics & Insights", level: 85 },
            { name: "Brand Development", level: 88 },
        ],
    },
];

const tools = [
    { name: "Figma", icon: <Figma size={18} /> },
    { name: "LinkedIn", icon: <Globe size={18} /> },
    { name: "Instagram", icon: <MessageSquare size={18} /> },
    { name: "Analytics", icon: <Target size={18} /> },
    { name: "Notion", icon: <Brain size={18} /> },
    { name: "Canva", icon: <Palette size={18} /> },
];

function SkillBar({ name, level, color, visible }: { name: string; level: number; color: string; visible: boolean }) {
    return (
        <div style={{ marginBottom: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ fontSize: "14px", color: "#e2e8f0", fontWeight: 500 }}>{name}</span>
                <span style={{ fontSize: "13px", color: color, fontWeight: 600 }}>{level}%</span>
            </div>
            <div className="skill-bar">
                <div
                    className="skill-bar-fill"
                    style={{
                        width: visible ? `${level}%` : "0%",
                        background: `linear-gradient(90deg, ${color}, ${color}99)`,
                    }}
                />
            </div>
        </div>
    );
}

export default function Skills() {
    const [visible, setVisible] = useState(false);
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.2 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="skills"
            ref={ref}
            style={{
                padding: "120px 24px",
                position: "relative",
                background: "linear-gradient(180deg, transparent 0%, rgba(147,51,234,0.04) 50%, transparent 100%)",
            }}
        >
            <div
                className="blob"
                style={{
                    width: "400px",
                    height: "400px",
                    background: "#ec4899",
                    right: "-100px",
                    top: "20%",
                    opacity: 0.07,
                }}
            />

            <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "80px" }}>
                    <span className="section-label">Expertise</span>
                    <h2 className="section-title">
                        My Professional{" "}
                        <span className="gradient-text">Skill Set</span>
                    </h2>
                    <p className="section-desc" style={{ margin: "0 auto" }}>
                        A versatile blend of creative design, human resources expertise, and
                        data-driven marketing strategy.
                    </p>
                </div>

                {/* Skill cards */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "24px",
                        marginBottom: "60px",
                    }}
                >
                    {skillCategories.map((cat, idx) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="glass glass-hover card-ring"
                            style={{
                                padding: "32px",
                                borderRadius: "24px",
                            }}
                        >
                            <div
                                style={{
                                    width: "48px",
                                    height: "48px",
                                    borderRadius: "14px",
                                    background: `${cat.color}22`,
                                    border: `1px solid ${cat.color}40`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: cat.color,
                                    marginBottom: "20px",
                                }}
                            >
                                {cat.icon}
                            </div>
                            <h3
                                style={{
                                    fontFamily: "'Outfit', sans-serif",
                                    fontWeight: 700,
                                    fontSize: "18px",
                                    color: "#f0f4ff",
                                    marginBottom: "24px",
                                }}
                            >
                                {cat.title}
                            </h3>
                            {cat.skills.map((skill) => (
                                <SkillBar
                                    key={skill.name}
                                    name={skill.name}
                                    level={skill.level}
                                    color={cat.color}
                                    visible={visible}
                                />
                            ))}
                        </motion.div>
                    ))}
                </div>

                {/* Tools / Tech stack */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    viewport={{ once: true }}
                    style={{ textAlign: "center" }}
                >
                    <p
                        style={{
                            fontSize: "13px",
                            color: "#64748b",
                            letterSpacing: "2px",
                            textTransform: "uppercase",
                            marginBottom: "24px",
                            fontWeight: 600,
                        }}
                    >
                        Tools & Platforms
                    </p>
                    <div
                        style={{
                            display: "flex",
                            gap: "12px",
                            justifyContent: "center",
                            flexWrap: "wrap",
                        }}
                    >
                        {tools.map((tool) => (
                            <div
                                key={tool.name}
                                className="glass glass-hover"
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    padding: "12px 20px",
                                    borderRadius: "50px",
                                    fontSize: "14px",
                                    color: "#94a3b8",
                                    fontWeight: 500,
                                    cursor: "default",
                                }}
                            >
                                <span style={{ color: "#9333ea" }}>{tool.icon}</span>
                                {tool.name}
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          #skills > div > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          #skills > div > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </section >
    );
}
