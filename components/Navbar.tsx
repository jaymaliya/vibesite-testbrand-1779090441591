"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [badgePop, setBadgePop] = useState(false);
  const prevTotalRef = useRef(totalItems);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (totalItems !== prevTotalRef.current) {
      setBadgePop(true);
      prevTotalRef.current = totalItems;
      const t = setTimeout(() => setBadgePop(false), 350);
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  const navLinks = [
    { label: "Audio", href: "/shop" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Quicksand:wght@400;500;600;700&display=swap');

        .navbar-root {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          transition: box-shadow 0.3s ease, background-color 0.3s ease;
          background: rgba(253, 248, 248, 0.82);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }
        .navbar-root.scrolled {
          box-shadow: 0 4px 24px rgba(44,44,44,0.10);
        }
        .navbar-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 64px;
          height: 80px;
          max-width: 1280px;
          margin: 0 auto;
        }
        @media (max-width: 767px) {
          .navbar-inner {
            padding: 0 16px;
          }
        }
        .navbar-logo {
          font-family: 'Geist', sans-serif;
          font-size: 24px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #171818;
          text-decoration: none;
          cursor: pointer;
          transition: opacity 0.2s;
        }
        .navbar-logo:hover {
          opacity: 0.8;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 32px;
        }
        @media (max-width: 767px) {
          .nav-links {
            display: none;
          }
        }
        .nav-link {
          font-family: 'Quicksand', sans-serif;
          font-size: 18px;
          font-weight: 500;
          color: #444748;
          text-decoration: none;
          cursor: pointer;
          transition: color 0.2s;
          position: relative;
          padding-bottom: 2px;
        }
        .nav-link:hover {
          color: #8c4f10;
        }
        .nav-link.active {
          color: #8c4f10;
          border-bottom: 2px solid #8c4f10;
        }
        .nav-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .cart-btn {
          position: relative;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s;
          color: #171818;
        }
        .cart-btn:hover {
          background: rgba(23,24,24,0.08);
        }
        .cart-badge {
          position: absolute;
          top: 2px;
          right: 2px;
          background: #ba1a1a;
          color: #fff;
          font-family: 'Geist', sans-serif;
          font-size: 10px;
          font-weight: 700;
          border-radius: 9999px;
          min-width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 4px;
          transform: scale(1);
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
          letter-spacing: 0;
        }
        .cart-badge.pop {
          transform: scale(1.4);
        }
        .hamburger-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 8px;
          font-size: 24px;
          color: #171818;
          border-radius: 4px;
          transition: background 0.2s;
        }
        .hamburger-btn:hover {
          background: rgba(23,24,24,0.08);
        }
        @media (max-width: 767px) {
          .hamburger-btn {
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }
        .mobile-menu {
          overflow: hidden;
          max-height: 0;
          transition: max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease;
          opacity: 0;
          background: rgba(253, 248, 248, 0.98);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-top: 1px solid rgba(196, 199, 199, 0.4);
        }
        .mobile-menu.open {
          max-height: 400px;
          opacity: 1;
        }
        .mobile-menu-inner {
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          max-width: 1280px;
          margin: 0 auto;
        }
        .mobile-nav-link {
          font-family: 'Quicksand', sans-serif;
          font-size: 18px;
          font-weight: 600;
          color: #444748;
          text-decoration: none;
          cursor: pointer;
          padding: 12px 16px;
          border-radius: 8px;
          transition: background 0.2s, color 0.2s;
          display: block;
        }
        .mobile-nav-link:hover {
          background: rgba(140, 79, 16, 0.08);
          color: #8c4f10;
        }
        .mobile-cart-link {
          font-family: 'Geist', sans-serif;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #ffffff;
          background: #171818;
          padding: 12px 16px;
          border-radius: 8px;
          cursor: pointer;
          border: none;
          text-align: left;
          margin-top: 8px;
          transition: background 0.2s;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .mobile-cart-link:hover {
          background: #2c2c2c;
        }
        .shop-btn {
          font-family: 'Geist', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          background: #171818;
          color: #ffffff;
          border: none;
          padding: 10px 20px;
          border-radius: 4px;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          text-decoration: none;
        }
        .shop-btn:hover {
          background: #2c2c2c;
          transform: translateY(-1px);
        }
        .shop-btn:active {
          transform: scale(0.97);
        }
      `}</style>

      <header>
        <nav className={`navbar-root${scrolled ? " scrolled" : ""}`}>
          <div className="navbar-inner">
            <span
              className="navbar-logo"
              onClick={() => router.push("/")}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && router.push("/")}
            >
              AURA
            </span>

            <div className="nav-links">
              {navLinks.map((link) => (
                <span
                  key={link.label}
                  className="nav-link"
                  onClick={() => router.push(link.href)}
                  role="link"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && router.push(link.href)}
                >
                  {link.label}
                </span>
              ))}
            </div>

            <div className="nav-right">
              <span
                className="shop-btn"
                onClick={() => router.push("/shop")}
                role="link"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && router.push("/shop")}
                style={{ display: "none" }}
              >
                Shop
              </span>

              <button
                className="cart-btn"
                onClick={() => router.push("/checkout")}
                aria-label={`Cart with ${totalItems} items`}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                {totalItems > 0 && (
                  <span className={`cart-badge${badgePop ? " pop" : ""}`}>
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </button>

              <button
                className="hamburger-btn"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className={`mobile-menu${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
            <div className="mobile-menu-inner">
              {navLinks.map((link) => (
                <span
                  key={link.label}
                  className="mobile-nav-link"
                  onClick={() => {
                    router.push(link.href);
                    setMenuOpen(false);
                  }}
                  role="link"
                  tabIndex={menuOpen ? 0 : -1}
                >
                  {link.label}
                </span>
              ))}
              <button
                className="mobile-cart-link"
                onClick={() => {
                  router.push("/checkout");
                  setMenuOpen(false);
                }}
                tabIndex={menuOpen ? 0 : -1}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                View Cart
                {totalItems > 0 && (
                  <span
                    style={{
                      background: "#ba1a1a",
                      color: "#fff",
                      borderRadius: "9999px",
                      fontSize: "11px",
                      fontWeight: 700,
                      padding: "1px 6px",
                      marginLeft: "auto",
                    }}
                  >
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}