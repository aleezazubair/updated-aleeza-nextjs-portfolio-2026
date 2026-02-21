"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
    Mail,
    Linkedin,
    Send,
    CheckCircle2,
    MessageSquare,
    MapPin,
} from "lucide-react";

const contactInfo = [
    {
        icon: <Mail size={22} />,
        label: "Email",
        value: "aleezazubiar43@gmail.com",
        href: "mailto:aleezazubiar43@gmail.com",
        color: "#9333ea",
    },
    {
        icon: <Linkedin size={22} />,
        label: "LinkedIn",
        value: "linkedin.com/in/aleeza-zubair",
        href: "https://www.linkedin.com/in/aleeza-zubair-6b887b2b5/",
        color: "#06b6d4",
    },
    {
        icon: <MapPin size={22} />,
        label: "Location",
        value: "Pakistan",
        href: null,
        color: "#ec4899",
    },
];

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setSent(true);
            setTimeout(() => setSent(false), 4000);
            setForm({ name: "", email: "", subject: "", message: "" });
        }, 1500);
    };

    return (
        <section
            id="contact"
            style={{
                padding: "120px 24px 80px",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Background blobs */}
            <div
                className="blob"
                style={{
                    width: "500px",
                    height: "500px",
                    background: "#9333ea",
                    right: "-150px",
                    bottom: "-100px",
                    opacity: 0.1,
                }}
            />
            <div
                className="blob"
                style={{
                    width: "300px",
                    height: "300px",
                    background: "#06b6d4",
                    left: "-100px",
                    top: "20%",
                    opacity: 0.07,
                }}
            />

            <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "80px" }}>
                    <span className="section-label">Get In Touch</span>
                    <h2 className="section-title">
                        Let's Work{" "}
                        <span className="gradient-text">Together</span>
                    </h2>
                    <p className="section-desc" style={{ margin: "0 auto" }}>
                        Whether you have a project in mind, want to collaborate, or just say
                        hi — my inbox is always open.
                    </p>
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1.5fr",
                        gap: "40px",
                        alignItems: "start",
                    }}
                >
                    {/* Left: Contact info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        style={{ display: "flex", flexDirection: "column", gap: "16px" }}
                    >
                        {contactInfo.map((item) => {
                            const content = (
                                <div
                                    className="glass glass-hover"
                                    style={{
                                        padding: "24px",
                                        borderRadius: "20px",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "16px",
                                        cursor: item.href ? "pointer" : "default",
                                        textDecoration: "none",
                                        color: "inherit",
                                    }}
                                >
                                    <div
                                        style={{
                                            width: "48px",
                                            height: "48px",
                                            borderRadius: "14px",
                                            background: `${item.color}20`,
                                            border: `1px solid ${item.color}40`,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            color: item.color,
                                            flexShrink: 0,
                                        }}
                                    >
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p style={{ fontSize: "12px", color: "#64748b", fontWeight: 600, marginBottom: "4px", textTransform: "uppercase", letterSpacing: "1px" }}>
                                            {item.label}
                                        </p>
                                        <p style={{ fontSize: "15px", color: "#e2e8f0", fontWeight: 500 }}>
                                            {item.value}
                                        </p>
                                    </div>
                                </div>
                            );
                            return item.href ? (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    target={item.href.startsWith("http") ? "_blank" : undefined}
                                    rel="noopener noreferrer"
                                    style={{ textDecoration: "none" }}
                                >
                                    {content}
                                </a>
                            ) : (
                                <div key={item.label}>{content}</div>
                            );
                        })}

                        {/* Availability indicator */}
                        <div
                            className="glass"
                            style={{
                                padding: "24px",
                                borderRadius: "20px",
                                marginTop: "8px",
                                border: "1px solid rgba(34,197,94,0.2)",
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                                <div
                                    style={{
                                        width: "10px",
                                        height: "10px",
                                        borderRadius: "50%",
                                        background: "#22c55e",
                                        boxShadow: "0 0 10px #22c55e",
                                        animation: "pulse-slow 2s ease-in-out infinite",
                                    }}
                                />
                                <span style={{ fontSize: "13px", color: "#22c55e", fontWeight: 700, fontFamily: "'Outfit', sans-serif" }}>
                                    Available for freelance
                                </span>
                            </div>
                            <p style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.6 }}>
                                Open to UI/UX design, social media consulting, and HR project collaborations.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right: Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="glass"
                        style={{
                            padding: "40px",
                            borderRadius: "28px",
                            position: "relative",
                            overflow: "hidden",
                        }}
                    >
                        {sent && (
                            <div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    background: "rgba(5,7,20,0.95)",
                                    borderRadius: "28px",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    zIndex: 10,
                                    gap: "16px",
                                }}
                            >
                                <CheckCircle2 size={56} style={{ color: "#22c55e" }} />
                                <p style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "22px", color: "#f0f4ff" }}>
                                    Message Sent!
                                </p>
                                <p style={{ color: "#94a3b8", fontSize: "15px" }}>
                                    I'll get back to you soon.
                                </p>
                            </div>
                        )}
                        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "32px" }}>
                            <MessageSquare size={20} style={{ color: "#9333ea" }} />
                            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "20px", color: "#f0f4ff" }}>
                                Send a Message
                            </h3>
                        </div>
                        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                                <div>
                                    <label htmlFor="name" style={{ display: "block", fontSize: "13px", color: "#94a3b8", fontWeight: 600, marginBottom: "8px" }}>
                                        Your Name
                                    </label>
                                    <input
                                        id="name"
                                        name="name"
                                        className="contact-input"
                                        placeholder="Jane Doe"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                        suppressHydrationWarning
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" style={{ display: "block", fontSize: "13px", color: "#94a3b8", fontWeight: 600, marginBottom: "8px" }}>
                                        Email Address
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        className="contact-input"
                                        placeholder="jane@example.com"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        suppressHydrationWarning
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="subject" style={{ display: "block", fontSize: "13px", color: "#94a3b8", fontWeight: 600, marginBottom: "8px" }}>
                                    Subject
                                </label>
                                <input
                                    id="subject"
                                    name="subject"
                                    className="contact-input"
                                    placeholder="What's this about?"
                                    value={form.subject}
                                    onChange={handleChange}
                                    required
                                    suppressHydrationWarning
                                />
                            </div>
                            <div>
                                <label htmlFor="message" style={{ display: "block", fontSize: "13px", color: "#94a3b8", fontWeight: 600, marginBottom: "8px" }}>
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    className="contact-input"
                                    placeholder="Tell me about your project or idea..."
                                    rows={5}
                                    value={form.message}
                                    onChange={handleChange}
                                    required
                                    style={{ resize: "vertical", minHeight: "120px" }}
                                    suppressHydrationWarning
                                />
                            </div>
                            <button
                                id="contact-submit"
                                type="submit"
                                className="btn-primary"
                                disabled={loading}
                                style={{ justifyContent: "center" }}
                            >
                                <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                    {loading ? "Sending..." : "Send Message"}
                                    <Send size={16} />
                                </span>
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          #contact > div > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          #contact .glass form > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </section>
    );
}
