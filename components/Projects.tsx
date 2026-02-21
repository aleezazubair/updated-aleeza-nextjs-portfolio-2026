"use client";
import { ExternalLink, Figma, Users, BarChart3, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
    {
        id: 1,
        title: "Mobile App UI/UX Redesign",
        category: "UI/UX Design",
        description:
            "Redesigned a mobile application to dramatically improve user flow and visual hierarchy. Focused on accessibility, intuitive navigation, and a modern aesthetic that aligned with brand values.",
        tags: ["Figma", "User Research", "Prototyping", "Mobile"],
        icon: <Figma size={28} />,
        color: "#9333ea",
        gradient: "linear-gradient(135deg, #9333ea22 0%, #ec489922 100%)",
        borderColor: "#9333ea40",
        metrics: [
            { label: "Improved UX Score", value: "+40%" },
            { label: "Task Completion", value: "+60%" },
        ],
        link: "#",
    },
    {
        id: 2,
        title: "HR Onboarding System Revamp",
        category: "HR & Organization",
        description:
            "Created a comprehensive onboarding experience and interactive dashboard that streamlined HR operations. Reduced new-hire ramp-up time and improved team integration through structured workflows.",
        tags: ["HR Strategy", "Dashboard Design", "Process Optimization"],
        icon: <Users size={28} />,
        color: "#ec4899",
        gradient: "linear-gradient(135deg, #ec489922 0%, #f9731622 100%)",
        borderColor: "#ec489940",
        metrics: [
            { label: "Onboarding Time", value: "-35%" },
            { label: "Employee Satisfaction", value: "+50%" },
        ],
        link: "#",
    },
    {
        id: 3,
        title: "Instagram Campaign — 70% Engagement Surge",
        category: "Social Media Marketing",
        description:
            "Developed and executed a high-impact Instagram campaign that boosted audience engagement by 70%. Leveraged data analytics, compelling storytelling, and strategic posting schedules to maximize reach.",
        tags: ["Content Strategy", "Instagram", "Analytics", "Brand Voice"],
        icon: <BarChart3 size={28} />,
        color: "#06b6d4",
        gradient: "linear-gradient(135deg, #06b6d422 0%, #8b5cf622 100%)",
        borderColor: "#06b6d440",
        metrics: [
            { label: "Engagement Boost", value: "70%" },
            { label: "Follower Growth", value: "+45%" },
        ],
        link: "#",
    },
];

export default function Projects() {
    return (
        <section
            id="projects"
            style={{
                padding: "120px 24px",
                position: "relative",
                overflow: "hidden",
            }}
        >
            <div
                className="blob"
                style={{
                    width: "500px",
                    height: "500px",
                    background: "#06b6d4",
                    left: "-150px",
                    bottom: "0",
                    opacity: 0.06,
                }}
            />

            <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "80px" }}>
                    <span className="section-label">My Work</span>
                    <h2 className="section-title">
                        Featured{" "}
                        <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="section-desc" style={{ margin: "0 auto" }}>
                        A curated selection of projects spanning UI/UX design, people
                        management systems, and digital marketing campaigns.
                    </p>
                </div>

                {/* Project cards */}
                <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="glass glass-hover card-ring"
                            style={{
                                borderRadius: "28px",
                                padding: "48px",
                                display: "grid",
                                gridTemplateColumns: idx % 2 === 0 ? "1fr 380px" : "380px 1fr",
                                gap: "60px",
                                alignItems: "center",
                                position: "relative",
                                overflow: "hidden",
                            }}
                        >
                            {/* Background gradient */}
                            <div
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0,
                                    background: project.gradient,
                                    opacity: 0.4,
                                    borderRadius: "28px",
                                }}
                            />

                            {/* Content */}
                            <div
                                style={{
                                    position: "relative",
                                    zIndex: 1,
                                    order: idx % 2 === 0 ? 1 : 2,
                                }}
                            >
                                <div
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: "8px",
                                        padding: "6px 16px",
                                        borderRadius: "50px",
                                        background: `${project.color}22`,
                                        border: `1px solid ${project.borderColor}`,
                                        color: project.color,
                                        fontSize: "12px",
                                        fontFamily: "'Outfit', sans-serif",
                                        fontWeight: 700,
                                        letterSpacing: "1px",
                                        textTransform: "uppercase",
                                        marginBottom: "20px",
                                    }}
                                >
                                    {project.category}
                                </div>
                                <h3
                                    style={{
                                        fontFamily: "'Outfit', sans-serif",
                                        fontWeight: 800,
                                        fontSize: "clamp(1.4rem, 3vw, 2rem)",
                                        color: "#f0f4ff",
                                        lineHeight: 1.2,
                                        marginBottom: "16px",
                                    }}
                                >
                                    {project.title}
                                </h3>
                                <p
                                    style={{
                                        fontSize: "15px",
                                        color: "#94a3b8",
                                        lineHeight: 1.75,
                                        marginBottom: "24px",
                                    }}
                                >
                                    {project.description}
                                </p>
                                {/* Tags */}
                                <div
                                    style={{
                                        display: "flex",
                                        gap: "8px",
                                        flexWrap: "wrap",
                                        marginBottom: "32px",
                                    }}
                                >
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="tag-pill">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <a
                                    href={project.link}
                                    className="btn-secondary"
                                    style={{ display: "inline-flex", gap: "8px" }}
                                >
                                    View Details
                                    <ArrowUpRight size={16} />
                                </a>
                            </div>

                            {/* Visual panel */}
                            <div
                                style={{
                                    position: "relative",
                                    zIndex: 1,
                                    order: idx % 2 === 0 ? 2 : 1,
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "16px",
                                }}
                            >
                                {/* Icon display */}
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        height: "180px",
                                        borderRadius: "20px",
                                        background: `${project.color}15`,
                                        border: `1px solid ${project.borderColor}`,
                                        color: project.color,
                                        fontSize: "72px",
                                        marginBottom: "8px",
                                    }}
                                >
                                    <div
                                        style={{
                                            width: "80px",
                                            height: "80px",
                                            borderRadius: "24px",
                                            background: `${project.color}25`,
                                            border: `2px solid ${project.borderColor}`,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}
                                    >
                                        {project.icon}
                                    </div>
                                </div>
                                {/* Metrics */}
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                                    {project.metrics.map((m) => (
                                        <div
                                            key={m.label}
                                            style={{
                                                background: "rgba(255,255,255,0.04)",
                                                border: "1px solid rgba(255,255,255,0.08)",
                                                borderRadius: "16px",
                                                padding: "16px",
                                                textAlign: "center",
                                            }}
                                        >
                                            <div
                                                style={{
                                                    fontFamily: "'Outfit', sans-serif",
                                                    fontWeight: 800,
                                                    fontSize: "1.5rem",
                                                    color: project.color,
                                                }}
                                            >
                                                {m.value}
                                            </div>
                                            <div style={{ fontSize: "11px", color: "#64748b", fontWeight: 500, marginTop: "4px" }}>
                                                {m.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          #projects .glass { grid-template-columns: 1fr !important; padding: 32px !important; gap: 32px !important; }
          #projects .glass > div { order: unset !important; }
        }
      `}</style>
        </section>
    );
}
