"use client";
import { CheckCircle2, Lightbulb, Users, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const traits = [
    { icon: <Lightbulb size={20} />, label: "Creative Thinker" },
    { icon: <Users size={20} />, label: "People-Centric" },
    { icon: <TrendingUp size={20} />, label: "Data-Driven" },
    { icon: <CheckCircle2 size={20} />, label: "Detail-Oriented" },
];

const highlights = [
    "B.S. Information Technology",
    "18+ months professional experience",
    "Senior Social Media R&D Lead",
    "HR Professional & Strategist",
    "Expanding expertise in UI/UX",
    "Passionate about digital innovation",
];

export default function About() {
    return (
        <section
            id="about"
            style={{
                padding: "120px 24px",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Background accent */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.08 }}
                viewport={{ once: true }}
                className="blob"
                style={{
                    width: "500px",
                    height: "500px",
                    background: "#9333ea",
                    left: "-200px",
                    top: "50%",
                    transform: "translateY(-50%)",
                }}
            />

            <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "80px",
                        alignItems: "center",
                    }}
                >
                    {/* Left - Avatar / Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        style={{ display: "flex", justifyContent: "center" }}
                    >
                        <div style={{ position: "relative", width: "360px", height: "420px" }}>
                            {/* Outer decorative ring */}
                            <div
                                style={{
                                    position: "absolute",
                                    inset: "-20px",
                                    borderRadius: "40% 60% 70% 30% / 40% 50% 60% 50%",
                                    border: "1px solid rgba(147,51,234,0.2)",
                                    animation: "spin-slow 15s linear infinite",
                                }}
                            />
                            {/* Main card */}
                            <div
                                className="glass"
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    borderRadius: "30px",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    padding: "40px",
                                    position: "relative",
                                    overflow: "hidden",
                                }}
                            >
                                {/* Avatar placeholder - gradient monogram */}
                                <div
                                    style={{
                                        width: "120px",
                                        height: "120px",
                                        borderRadius: "50%",
                                        background:
                                            "linear-gradient(135deg, #9333ea, #ec4899, #06b6d4)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: "48px",
                                        fontFamily: "'Outfit', sans-serif",
                                        fontWeight: 800,
                                        color: "white",
                                        marginBottom: "24px",
                                        boxShadow: "0 20px 60px rgba(147,51,234,0.5)",
                                        animation: "float 4s ease-in-out infinite",
                                    }}
                                >
                                    AZ
                                </div>
                                <div style={{ textAlign: "center" }}>
                                    <p
                                        style={{
                                            fontFamily: "'Outfit', sans-serif",
                                            fontWeight: 700,
                                            fontSize: "20px",
                                            color: "#f0f4ff",
                                            marginBottom: "4px",
                                        }}
                                    >
                                        Aleeza Zubair
                                    </p>
                                    <p style={{ fontSize: "14px", color: "#94a3b8" }}>
                                        UI/UX · HR · Social Media
                                    </p>
                                </div>
                                {/* Trait pills */}
                                <div
                                    style={{
                                        marginTop: "24px",
                                        display: "flex",
                                        flexWrap: "wrap",
                                        gap: "8px",
                                        justifyContent: "center",
                                    }}
                                >
                                    {traits.map((t) => (
                                        <div
                                            key={t.label}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "6px",
                                                padding: "6px 14px",
                                                borderRadius: "50px",
                                                background: "rgba(147,51,234,0.1)",
                                                border: "1px solid rgba(147,51,234,0.2)",
                                                fontSize: "12px",
                                                color: "#a855f7",
                                                fontFamily: "'Outfit', sans-serif",
                                                fontWeight: 600,
                                            }}
                                        >
                                            {t.icon}
                                            {t.label}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right - Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <span className="section-label">About Me</span>
                        <h2 className="section-title">
                            Passionate About{" "}
                            <span className="gradient-text">People & Design</span>
                        </h2>
                        <p
                            style={{
                                fontSize: "16px",
                                color: "#94a3b8",
                                lineHeight: 1.8,
                                marginBottom: "16px",
                            }}
                        >
                            I am a highly adaptable and intellectual professional with a strong
                            passion for continuous learning and a versatile skill set. Holding a
                            degree in Information Technology, I stay connected with the latest
                            advancements and emerging trends.
                        </p>
                        <p
                            style={{
                                fontSize: "16px",
                                color: "#94a3b8",
                                lineHeight: 1.8,
                                marginBottom: "32px",
                            }}
                        >
                            Over 18+ months, I've refined my expertise as a{" "}
                            <span style={{ color: "#a855f7", fontWeight: 600 }}>
                                Senior Social Media R&D Lead
                            </span>{" "}
                            and{" "}
                            <span style={{ color: "#ec4899", fontWeight: 600 }}>
                                HR professional
                            </span>
                            , driven by a deep passion for IT development, organizational behavior,
                            and empowering company infrastructure. Currently expanding into UI/UX
                            design to create innovative, user-centered solutions.
                        </p>

                        {/* Highlights grid */}
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: "12px",
                            }}
                        >
                            {highlights.map((item) => (
                                <div
                                    key={item}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "10px",
                                        fontSize: "14px",
                                        color: "#94a3b8",
                                    }}
                                >
                                    <CheckCircle2
                                        size={16}
                                        style={{ color: "#9333ea", flexShrink: 0 }}
                                    />
                                    {item}
                                </div>
                            ))}
                        </div>

                        <div style={{ marginTop: "40px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
                            <a href="#projects" className="btn-primary">
                                <span>View Projects</span>
                            </a>
                            <a
                                href="https://www.linkedin.com/in/aleeza-zubair-6b887b2b5/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary"
                            >
                                LinkedIn Profile
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          #about > div > div { grid-template-columns: 1fr !important; gap: 48px !important; }
          #about > div > div > div:first-child { order: -1; justify-content: center; }
          #about > div > div > div:first-child > div { width: 280px !important; height: 320px !important; }
        }
      `}</style>
        </section >
    );
}
