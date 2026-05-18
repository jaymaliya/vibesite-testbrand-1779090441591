"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState("");

  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setSubscribed(true);
    setEmail("");
  };

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const socials = [
    {
      label: "Instagram",
      href: "https://instagram.com",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
        </svg>
      ),
    },
    {
      label: "Twitter / X",
      href: "https://twitter.com",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4l16 16M4 20L20 4"/>
        </svg>
      ),
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
        </svg>
      ),
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Quicksand:wght@400;500;600;700&display=swap');

        .footer-root {
          background: #171818;
          color: #f4f0ef;
          font-family: 'Quicksand', sans-serif;
        }
        .footer-top {
          max-width: 1280px;
          margin: 0 auto;
          padding: 64px 64px 48px;
          display: grid;
          grid-template-columns: 1.5fr 1fr 1.5fr;
          gap: 48px;
        }
        @media (max-width: 1023px) {
          .footer-top {
            grid-template-columns: 1fr 1fr;
            padding: 48px 32px 40px;
          }
        }
        @media (max-width: 640px) {
          .footer-top {
            grid-template-columns: 1fr;
            padding: 40px 16px 32px;
            gap: 36px;
          }
        }
        .footer-brand-name {
          font-family: 'Geist', sans-serif;
          font-size: 28px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin-bottom: 12px;
          cursor: pointer;
        }
        .footer-tagline {
          font-size: 15px;
          font-weight: 400;
          line-height: 1.65;
          color: #c8c6c5;
          margin-bottom: 24px;
          max-width: 280px;
        }
        .footer-socials {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        .footer-social-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(196, 199, 199, 0.25);
          color: #c8c6c5;
          text-decoration: none;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.2s;
          background: rgba(255,255,255,0.04);
        }
        .footer-social-btn:hover {
          background: rgba(251, 188, 0, 0.15);
          border-color: #fbbc00;
          color: #fbbc00;
          transform: translateY(-2px);
        }
        .footer-section-heading {
          font-family: 'Geist', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #fbbc00;
          margin-bottom: 20px;
        }
        .footer-links {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-link {
          font-size: 15px;
          font-weight: 500;
          color: #c8c6c5;
          text-decoration: none;
          cursor: pointer;
          transition: color 0.2s;
          display: inline-block;
        }
        .footer-link:hover {
          color: #ffffff;
        }
        .newsletter-form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .newsletter-desc {
          font-size: 14px;
          font-weight: 400;
          line-height: 1.6;
          color: #c8c6c5;
          margin-bottom: 4px;
        }
        .newsletter-input-row {
          display: flex;
          gap: 0;
          border-radius: 6px;
          overflow: hidden;
          border: 1px solid rgba(196, 199, 199, 0.2);
          transition: border-color 0.2s;
        }
        .newsletter-input-row:focus-within {
          border-color: #fbbc00;
        }
        .newsletter-input {
          flex: 1;
          background: rgba(255,255,255,0.06);
          border: none;
          outline: none;
          padding: 11px 14px;
          font-family: 'Quicksand', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #ffffff;
          min-width: 0;
        }
        .newsletter-input::placeholder {
          color: #747878;
        }
        .newsletter-btn {
          background: #fbbc00;
          color: #171818;
          border: none;
          padding: 11px 18px;
          font-family: 'Geist', sans-serif;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .newsletter-btn:hover {
          background: #e6aa00;
        }
        .newsletter-btn:active {
          transform: scale(0.97);
        }
        .newsletter-error {
          font-size: 12px;
          color: #ffdad6;
          margin-top: -4px;
        }
        .newsletter-success {
          font-size: 13px;
          font-weight: 600;
          color: #fbbc00;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 0;
        }
        .footer-divider {
          max-width: 1280px;
          margin: 0 auto;
          border: none;
          border-top: 1px solid rgba(196, 199, 199, 0.12);
        }
        .footer-bottom {
          max-width: 1280px;
          margin: 0 auto;
          padding: 20px 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
        }
        @media (max-width: 640px) {
          .footer-bottom {
            padding: 20px 16px;
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }
        }
        .footer-copyright {
          font-size: 13px;
          font-weight: 400;
          color: #747878;
        }
        .footer-copyright span {
          color: #c8c6c5;
          font-weight: 600;
        }
        .footer-legal-links {
          display: flex;
          gap: 20px;
          align-items: center;
        }
        .footer-legal-link {
          font-size: 12px;
          font-weight: 500;
          color: #747878;
          text-decoration: none;
          cursor: pointer;
          transition: color 0.2s;
        }
        .footer-legal-link:hover {
          color: #c8c6c5;
        }
        .footer-accent-bar {
          height: 3px;
          background: linear-gradient(90deg, #fbbc00 0%, #8c4f10 50%, #171818 100%);
        }
      `}</style>

      <footer className="footer-root">
        <div className="footer-accent-bar" />

        <div className="footer-top">
          {/* Brand Column */}
          <div>
            <div
              className="footer-brand-name"
              onClick={() => router.push("/")}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && router.push("/")}
            >
              AURA
            </div>
            <p className="footer-tagline">
              Precision engineered warmth. Audio equipment crafted for those who demand clarity, depth, and uncompromising quality in every listen.
            </p>
            <div className="footer-socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label={s.label}
                  title={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="footer-section-heading">Quick Links</p>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <span
                    className="footer-link"
                    onClick={() => router.push(link.href)}
                    role="link"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && router.push(link.href)}
                  >
                    {link.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="footer-section-heading">Stay in the Loop</p>
            {subscribed ? (
              <div className="newsletter-success">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fbbc00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                You're subscribed! Welcome to AURA.
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
                <p className="newsletter-desc">
                  Get exclusive drops, early access, and audio insights delivered straight to your inbox.
                </p>
                <div className="newsletter-input-row">
                  <input
                    type="email"
                    className="newsletter-input"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError("");
                    }}
                    aria-label="Email address"
                  />
                  <button type="submit" className="newsletter-btn">
                    Subscribe
                  </button>
                </div>
                {emailError && (
                  <p className="newsletter-error" role="alert">
                    {emailError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} <span>AURA</span>. All rights reserved.
          </p>
          <div className="footer-legal-links">
            <span
              className="footer-legal-link"
              onClick={() => router.push("/privacy")}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && router.push("/privacy")}
            >
              Privacy Policy
            </span>
            <span
              className="footer-legal-link"
              onClick={() => router.push("/terms")}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && router.push("/terms")}
            >
              Terms of Service
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}