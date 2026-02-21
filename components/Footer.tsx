"use client";
import { Heart, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
    return (
        <footer
            style={{
                padding: "48px 24px 32px",
                borderTop: "1px solid rgba(255,255,255,0.06)",
                position: "relative",
            }}
        >
            <div
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "24px",
                }}
            >
                {/* Logo + tagline */}
                <div>
                    <span
                        style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontWeight: 800,
                            fontSize: "22px",
                            background: "linear-gradient(135deg, #9333ea 0%, #ec4899 50%, #06b6d4 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}
                    >
                        Aleeza.
                    </span>
                    <p style={{ fontSize: "13px", color: "#64748b", marginTop: "6px" }}>
                        UI/UX Designer · HR Professional · Digital Creative
                    </p>
                </div>

                {/* Nav links */}
                <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                    {["#hero", "#about", "#skills", "#projects", "#contact"].map((href) => (
                        <a
                            key={href}
                            href={href}
                            className="nav-link"
                            style={{ fontSize: "13px" }}
                        >
                            {href.slice(1).charAt(0).toUpperCase() + href.slice(2)}
                        </a>
                    ))}
                </div>

                {/* Social + scroll to top */}
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <a
                        href="https://www.linkedin.com/in/aleeza-zubair-6b887b2b5/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="glass"
                        style={{
                            width: "38px",
                            height: "38px",
                            borderRadius: "10px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#94a3b8",
                            textDecoration: "none",
                            transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.color = "#06b6d4";
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.color = "#94a3b8";
                        }}
                    >
                        <Linkedin size={16} />
                    </a>
                    <a
                        href="mailto:aleezazubiar43@gmail.com"
                        aria-label="Email"
                        className="glass"
                        style={{
                            width: "38px",
                            height: "38px",
                            borderRadius: "10px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#94a3b8",
                            textDecoration: "none",
                            transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.color = "#9333ea";
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.color = "#94a3b8";
                        }}
                    >
                        <Mail size={16} />
                    </a>
                    <a
                        href="#hero"
                        aria-label="Back to top"
                        className="glass"
                        style={{
                            width: "38px",
                            height: "38px",
                            borderRadius: "10px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#94a3b8",
                            textDecoration: "none",
                            transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.color = "#a855f7";
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLAnchorElement).style.color = "#94a3b8";
                        }}
                    >
                        <ArrowUp size={16} />
                    </a>
                </div>
            </div>

            {/* Bottom bar */}
            <div
                style={{
                    maxWidth: "1200px",
                    margin: "32px auto 0",
                    paddingTop: "24px",
                    borderTop: "1px solid rgba(255,255,255,0.04)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                    fontSize: "13px",
                    color: "#64748b",
                }}
            >
                <span suppressHydrationWarning>© {new Date().getFullYear()} Aleeza Zubair. Made with</span>
                <Heart size={13} style={{ color: "#ec4899" }} />
                <span>and lots of creativity.</span>
            </div>
        </footer>
    );
}
