"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, Sparkles, Download, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

const roles = [
    "UI/UX Designer",
    "HR Professional",
    "Social Media Strategist",
    "Digital Creative",
];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayed, setDisplayed] = useState("");
    const [typing, setTyping] = useState(true);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        const currentRole = roles[roleIndex];
        if (typing) {
            if (displayed.length < currentRole.length) {
                timeoutRef.current = setTimeout(() => {
                    setDisplayed(currentRole.slice(0, displayed.length + 1));
                }, 60);
            } else {
                timeoutRef.current = setTimeout(() => setTyping(false), 2000);
            }
        } else {
            if (displayed.length > 0) {
                timeoutRef.current = setTimeout(() => {
                    setDisplayed(displayed.slice(0, -1));
                }, 35);
            } else {
                setRoleIndex((i) => (i + 1) % roles.length);
                setTyping(true);
            }
        }
        return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
    }, [displayed, typing, roleIndex]);

    return (
        <section
            id="hero"
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
                padding: "120px 24px 80px",
            }}
        >
            {/* Background blobs */}
            <div
                className="blob animate-pulse-slow"
                style={{
                    width: "600px",
                    height: "600px",
                    background: "#9333ea",
                    top: "-100px",
                    right: "-200px",
                }}
            />
            <div
                className="blob animate-pulse-slow"
                style={{
                    width: "400px",
                    height: "400px",
                    background: "#06b6d4",
                    bottom: "-50px",
                    left: "-150px",
                    animationDelay: "2s",
                }}
            />
            <div
                className="blob animate-pulse-slow"
                style={{
                    width: "300px",
                    height: "300px",
                    background: "#ec4899",
                    top: "40%",
                    left: "30%",
                    animationDelay: "1s",
                }}
            />

            {/* Orbiting ring */}
            <div
                style={{
                    position: "absolute",
                    width: "600px",
                    height: "600px",
                    borderRadius: "50%",
                    border: "1px solid rgba(147,51,234,0.12)",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    animation: "spin-slow 20s linear infinite",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    width: "800px",
                    height: "800px",
                    borderRadius: "50%",
                    border: "1px solid rgba(236,72,153,0.08)",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    animation: "spin-slow 30s linear infinite reverse",
                }}
            />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{
                    maxWidth: "900px",
                    width: "100%",
                    textAlign: "center",
                    position: "relative",
                    zIndex: 1,
                }}
            >
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="glass"
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "8px 20px",
                        borderRadius: "50px",
                        marginBottom: "32px",
                        fontSize: "14px",
                        color: "#a855f7",
                        fontFamily: "'Outfit', sans-serif",
                        fontWeight: 600,
                    }}
                >
                    <Sparkles size={14} />
                    <span>Available for new projects</span>
                </motion.div>

                {/* Main heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    style={{
                        fontSize: "clamp(2.8rem, 8vw, 6rem)",
                        fontWeight: 800,
                        lineHeight: 1.05,
                        marginBottom: "20px",
                    }}
                >
                    Hi, I'm{" "}
                    <span className="gradient-text">Aleeza Zubair</span>
                </motion.h1>

                {/* Typewriter */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    style={{
                        fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
                        fontFamily: "'Outfit', sans-serif",
                        fontWeight: 600,
                        color: "rgba(240,244,255,0.75)",
                        marginBottom: "24px",
                        minHeight: "2.5rem",
                    }}
                >
                    A creative{" "}
                    <span className="gradient-text">
                        {displayed}
                        <span
                            style={{
                                animation: "blink 1s ease infinite",
                                display: "inline-block",
                                marginLeft: "2px",
                            }}
                        >
                            |
                        </span>
                    </span>
                </motion.div>

                {/* Bio snippet */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    style={{
                        fontSize: "17px",
                        color: "rgba(148,163,184,0.9)",
                        maxWidth: "620px",
                        margin: "0 auto 40px",
                        lineHeight: 1.75,
                    }}
                >
                    Blending UI/UX design, people management & digital magic —
                    passionate about creating user-centered solutions that connect globally.
                </motion.p>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    style={{
                        display: "flex",
                        gap: "40px",
                        justifyContent: "center",
                        marginBottom: "48px",
                        flexWrap: "wrap",
                    }}
                >
                    {[
                        { value: "18+", label: "Months Experience" },
                        { value: "3+", label: "Key Specializations" },
                        { value: "70%", label: "Engagement Boost" },
                    ].map((stat) => (
                        <div key={stat.label} style={{ textAlign: "center" }}>
                            <div
                                style={{
                                    fontSize: "2.5rem",
                                    fontFamily: "'Outfit', sans-serif",
                                    fontWeight: 800,
                                    background:
                                        "linear-gradient(135deg, #9333ea, #ec4899, #06b6d4)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                {stat.value}
                            </div>
                            <div style={{ fontSize: "13px", color: "#64748b", fontWeight: 500, letterSpacing: "0.5px" }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    style={{
                        display: "flex",
                        gap: "16px",
                        justifyContent: "center",
                        flexWrap: "wrap",
                    }}
                >
                    <a href="#projects" className="btn-primary">
                        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            View My Work
                            <ArrowDown size={16} />
                        </span>
                    </a>
                    <a
                        href="mailto:aleezazubiar43@gmail.com"
                        className="btn-secondary"
                    >
                        <Mail size={16} />
                        Get In Touch
                    </a>
                </motion.div>

                {/* Social links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    style={{
                        display: "flex",
                        gap: "16px",
                        justifyContent: "center",
                        marginTop: "48px",
                    }}
                >
                    {[
                        {
                            icon: <Linkedin size={18} />,
                            href: "https://www.linkedin.com/in/aleeza-zubair-6b887b2b5/",
                            label: "LinkedIn",
                        },
                        {
                            icon: <Mail size={18} />,
                            href: "mailto:aleezazubiar43@gmail.com",
                            label: "Email",
                        },
                    ].map((social) => (
                        <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                            className="glass"
                            style={{
                                width: "44px",
                                height: "44px",
                                borderRadius: "12px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#94a3b8",
                                textDecoration: "none",
                                transition: "all 0.3s ease",
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLAnchorElement).style.color = "#a855f7";
                                (e.currentTarget as HTMLAnchorElement).style.borderColor =
                                    "rgba(147,51,234,0.4)";
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLAnchorElement).style.color = "#94a3b8";
                                (e.currentTarget as HTMLAnchorElement).style.borderColor =
                                    "rgba(255,255,255,0.08)";
                            }}
                        >
                            {social.icon}
                        </a>
                    ))}
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <a
                href="#about"
                style={{
                    position: "absolute",
                    bottom: "32px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    color: "#64748b",
                    textDecoration: "none",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "12px",
                    fontWeight: 500,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    animation: "float 3s ease-in-out infinite",
                }}
            >
                <span>Scroll</span>
                <ArrowDown size={16} />
            </a>
        </section>
    );
}
