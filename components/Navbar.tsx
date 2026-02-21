"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
            const sections = navLinks.map((l) => l.href.slice(1));
            for (const id of [...sections].reverse()) {
                const el = document.getElementById(id);
                if (el && window.scrollY >= el.offsetTop - 120) {
                    setActiveSection(id);
                    break;
                }
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            id="navbar"
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                transition: "all 0.4s ease",
                padding: "0 24px",
                background: scrolled
                    ? "rgba(5, 7, 20, 0.85)"
                    : "transparent",
                backdropFilter: scrolled ? "blur(20px)" : "none",
                borderBottom: scrolled
                    ? "1px solid rgba(255,255,255,0.06)"
                    : "none",
            }}
        >
            <div
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    height: "72px",
                }}
            >
                {/* Logo */}
                <a href="#hero" style={{ textDecoration: "none" }}>
                    <span
                        style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontWeight: 800,
                            fontSize: "22px",
                            background:
                                "linear-gradient(135deg, #9333ea 0%, #ec4899 50%, #06b6d4 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        Aleeza.
                    </span>
                </a>

                {/* Desktop nav */}
                <div
                    style={{
                        display: "flex",
                        gap: "32px",
                        alignItems: "center",
                    }}
                    className="desktop-nav"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="nav-link"
                            style={{
                                color:
                                    activeSection === link.href.slice(1)
                                        ? "#f0f4ff"
                                        : undefined,
                            }}
                        >
                            {activeSection === link.href.slice(1) && (
                                <span
                                    style={{
                                        position: "absolute",
                                        bottom: "-2px",
                                        left: 0,
                                        width: "100%",
                                        height: "2px",
                                        background:
                                            "linear-gradient(135deg, #9333ea, #ec4899, #06b6d4)",
                                        borderRadius: "2px",
                                    }}
                                />
                            )}
                            {link.label}
                        </a>
                    ))}
                    <a href="#contact" className="btn-primary" style={{ padding: "10px 24px", fontSize: "14px" }}>
                        <span>Hire Me</span>
                    </a>
                </div>

                {/* Mobile hamburger */}
                <button
                    id="mobile-menu-btn"
                    aria-label="Toggle menu"
                    onClick={() => setMenuOpen(!menuOpen)}
                    style={{
                        display: "none",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "#f0f4ff",
                        padding: "8px",
                    }}
                    className="mobile-menu-btn"
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div
                    className="glass"
                    style={{
                        padding: "20px 24px",
                        borderTop: "1px solid rgba(255,255,255,0.06)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "16px",
                    }}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="nav-link"
                            onClick={() => setMenuOpen(false)}
                            style={{ fontSize: "16px" }}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>
            )}

            <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
        </nav>
    );
}
