"use client";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

const products = [
  {
    id: "aura-core-charcoal",
    name: "AURA Core Speaker",
    subtitle: "Charcoal Edition",
    price: 299,
    color: "Charcoal",
    category: "Smart Speakers",
    badge: "Best Seller",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDShwhFIGWUiBVO3atihSh46IF6s7f2q32P92YoMQUwx6VUmCBXFauE_GIpLWAjSWHLydmeY6jus3c_06GseSkXofC3BDwnknOuMxmNcq3cqDxZKH4CO5u4Q14Bjej76CHxoFnlish7h37h4mhj5euj017CqK0gugBHfYXsS-gqNpwRaJPJJTkdfB_uxG0ef4pSHeh8Dg-70u4VjmcnxqwDO5ujF7mBMaEjzk7iY4ISQB0XbxONkSZn_gbQ87hXJRBiBnCeXVpCZes",
  },
  {
    id: "aura-core-copper",
    name: "AURA Core Speaker",
    subtitle: "Copper Edition",
    price: 299,
    color: "Copper",
    category: "Smart Speakers",
    badge: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDShwhFIGWUiBVO3atihSh46IF6s7f2q32P92YoMQUwx6VUmCBXFauE_GIpLWAjSWHLydmeY6jus3c_06GseSkXofC3BDwnknOuMxmNcq3cqDxZKH4CO5u4Q14Bjej76CHxoFnlish7h37h4mhj5euj017CqK0gugBHfYXsS-gqNpwRaJPJJTkdfB_uxG0ef4pSHeh8Dg-70u4VjmcnxqwDO5ujF7mBMaEjzk7iY4ISQB0XbxONkSZn_gbQ87hXJRBiBnCeXVpCZes",
  },
  {
    id: "aura-sub-charcoal",
    name: "AURA Sub 360",
    subtitle: "Portable Subwoofer",
    price: 399,
    color: "Charcoal",
    category: "Portable Subwoofers",
    badge: "New",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDShwhFIGWUiBVO3atihSh46IF6s7f2q32P92YoMQUwx6VUmCBXFauE_GIpLWAjSWHLydmeY6jus3c_06GseSkXofC3BDwnknOuMxmNcq3cqDxZKH4CO5u4Q14Bjej76CHxoFnlish7h37h4mhj5euj017CqK0gugBHfYXsS-gqNpwRaJPJJTkdfB_uxG0ef4pSHeh8Dg-70u4VjmcnxqwDO5ujF7mBMaEjzk7iY4ISQB0XbxONkSZn_gbQ87hXJRBiBnCeXVpCZes",
  },
  {
    id: "aura-stereo-pair",
    name: "AURA Stereo Pair",
    subtitle: "Dual Speaker Set",
    price: 549,
    color: "Charcoal",
    category: "Stereo Pairs",
    badge: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDShwhFIGWUiBVO3atihSh46IF6s7f2q32P92YoMQUwx6VUmCBXFauE_GIpLWAjSWHLydmeY6jus3c_06GseSkXofC3BDwnknOuMxmNcq3cqDxZKH4CO5u4Q14Bjej76CHxoFnlish7h37h4mhj5euj017CqK0gugBHfYXsS-gqNpwRaJPJJTkdfB_uxG0ef4pSHeh8Dg-70u4VjmcnxqwDO5ujF7mBMaEjzk7iY4ISQB0XbxONkSZn_gbQ87hXJRBiBnCeXVpCZes",
  },
  {
    id: "aura-mini-copper",
    name: "AURA Mini",
    subtitle: "Copper Edition",
    price: 199,
    color: "Copper",
    category: "Smart Speakers",
    badge: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDShwhFIGWUiBVO3atihSh46IF6s7f2q32P92YoMQUwx6VUmCBXFauE_GIpLWAjSWHLydmeY6jus3c_06GseSkXofC3BDwnknOuMxmNcq3cqDxZKH4CO5u4Q14Bjej76CHxoFnlish7h37h4mhj5euj017CqK0gugBHfYXsS-gqNpwRaJPJJTkdfB_uxG0ef4pSHeh8Dg-70u4VjmcnxqwDO5ujF7mBMaEjzk7iY4ISQB0XbxONkSZn_gbQ87hXJRBiBnCeXVpCZes",
  },
  {
    id: "aura-pro-charcoal",
    name: "AURA Pro",
    subtitle: "Charcoal Edition",
    price: 499,
    color: "Charcoal",
    category: "Smart Speakers",
    badge: "Limited",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDShwhFIGWUiBVO3atihSh46IF6s7f2q32P92YoMQUwx6VUmCBXFauE_GIpLWAjSWHLydmeY6jus3c_06GseSkXofC3BDwnknOuMxmNcq3cqDxZKH4CO5u4Q14Bjej76CHxoFnlish7h37h4mhj5euj017CqK0gugBHfYXsS-gqNpwRaJPJJTkdfB_uxG0ef4pSHeh8Dg-70u4VjmcnxqwDO5ujF7mBMaEjzk7iY4ISQB0XbxONkSZn_gbQ87hXJRBiBnCeXVpCZes",
  },
];

const allCategories = ["All", "Smart Speakers", "Portable Subwoofers", "Stereo Pairs"];
const allColors = ["All", "Charcoal", "Copper"];

export default function ShopPage() {
  const router = useRouter();
  const { items, addItem, removeItem, clearCart, totalItems, totalPrice } = useCart();

  const [activeCategory, setActiveCategory] = useState("All");
  const [activeColor, setActiveColor] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [colorChecks, setColorChecks] = useState<Record<string, boolean>>({ Charcoal: false, Copper: false });
  const [categoryChecks, setCategoryChecks] = useState<Record<string, boolean>>({
    "Smart Speakers": true,
    "Portable Subwoofers": false,
    "Stereo Pairs": false,
  });

  const gridRef = useRef<HTMLDivElement>(null);
  const [gridVisible, setGridVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setGridVisible(true);
      },
      { threshold: 0.05 }
    );
    if (gridRef.current) observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, []);

  const filteredProducts = products.filter((p) => {
    const catMatch = activeCategory === "All" || p.category === activeCategory;
    const colorMatch = activeColor === "All" || p.color === activeColor;
    const min = minPrice ? parseFloat(minPrice) : 0;
    const max = maxPrice ? parseFloat(maxPrice) : Infinity;
    const priceMatch = p.price >= min && p.price <= max;
    return catMatch && colorMatch && priceMatch;
  });

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      color: product.color,
      image: product.image,
    });
    setAddedItems((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Quicksand:wght@400;500;600&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');

        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
        }

        * { box-sizing: border-box; }

        body {
          font-family: 'Quicksand', sans-serif;
          background-color: #fdf8f8;
          color: #1c1b1b;
        }

        .page-enter {
          animation: pageEnter 0.6s ease-out both;
        }

        @keyframes pageEnter {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .card-hover {
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }
        .card-hover:hover {
          box-shadow: 0 20px 60px rgba(44,44,44,0.12);
          transform: translateY(-2px);
        }

        .btn-lift {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .btn-lift:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(44,44,44,0.18);
        }
        .btn-lift:active {
          transform: scale(0.97);
        }

        .grid-reveal {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .grid-reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .card-img {
          transition: transform 0.7s ease-out;
        }
        .card-img-wrapper:hover .card-img {
          transform: scale(1.08);
        }

        .filter-btn {
          transition: background 0.2s, color 0.2s, border-color 0.2s;
        }

        .nav-link-active {
          border-bottom: 2px solid #8c4f10;
          color: #8c4f10;
        }

        input[type="checkbox"].form-checkbox {
          accent-color: #2c2c2c;
        }

        .price-input {
          background: transparent;
          border: 0;
          border-bottom: 1px solid #5f5e5e;
          padding: 8px 8px 8px 16px;
          font-family: 'Quicksand', sans-serif;
          font-size: 16px;
          color: #171818;
          width: 100%;
          outline: none;
          transition: border-color 0.2s;
        }
        .price-input:focus {
          border-bottom-color: #171818;
        }
        .price-input::placeholder {
          color: #747878;
        }

        .backdrop-blur-nav {
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
      `}</style>

      <div
        className="page-enter min-h-screen flex flex-col"
        style={{ backgroundColor: "#fdf8f8", color: "#1c1b1b", fontFamily: "'Quicksand', sans-serif" }}
      >
        {/* TopNavBar */}
        <nav
          className="fixed top-0 w-full z-50 backdrop-blur-nav"
          style={{
            backgroundColor: "rgba(253,248,248,0.85)",
            boxShadow: "0 40px 40px rgba(44,44,44,0.04)",
          }}
        >
          <div
            className="flex justify-between items-center h-20 w-full mx-auto"
            style={{ paddingLeft: "clamp(16px, 5vw, 64px)", paddingRight: "clamp(16px, 5vw, 64px)", maxWidth: "1280px" }}
          >
            {/* Brand Logo */}
            <button
              onClick={() => router.push("/")}
              style={{
                fontFamily: "'Geist', sans-serif",
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#171818",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              AURA
            </button>

            {/* Navigation Links (Web) */}
            <div className="hidden md:flex items-center" style={{ gap: "32px" }}>
              <button
                onClick={() => router.push("/shop")}
                className="nav-link-active"
                style={{
                  fontFamily: "'Quicksand', sans-serif",
                  fontSize: "18px",
                  fontWeight: 500,
                  color: "#8c4f10",
                  background: "none",
                  border: "none",
                  borderBottom: "2px solid #8c4f10",
                  paddingBottom: "4px",
                  cursor: "pointer",
                  transition: "color 0.3s",
                }}
              >
                Audio
              </button>
              <button
                onClick={() => router.push("/shop")}
                style={{
                  fontFamily: "'Quicksand', sans-serif",
                  fontSize: "18px",
                  fontWeight: 500,
                  color: "#444748",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  transition: "color 0.3s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "#8c4f10")}
                onMouseOut={(e) => (e.currentTarget.style.color = "#444748")}
              >
                Accessories
              </button>
              <button
                onClick={() => router.push("/")}
                style={{
                  fontFamily: "'Quicksand', sans-serif",
                  fontSize: "18px",
                  fontWeight: 500,
                  color: "#444748",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  transition: "color 0.3s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "#8c4f10")}
                onMouseOut={(e) => (e.currentTarget.style.color = "#444748")}
              >
                About
              </button>
            </div>

            {/* Trailing Icon Actions */}
            <div className="flex items-center" style={{ gap: "24px", color: "#171818" }}>
              <button
                aria-label="shopping_bag"
                onClick={() => router.push("/checkout")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#171818",
                  position: "relative",
                  transition: "color 0.3s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "#8c4f10")}
                onMouseOut={(e) => (e.currentTarget.style.color = "#171818")}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>shopping_bag</span>
                {totalItems > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: "-6px",
                      right: "-6px",
                      backgroundColor: "#8c4f10",
                      color: "#fff",
                      borderRadius: "9999px",
                      fontSize: "10px",
                      fontWeight: 700,
                      minWidth: "18px",
                      height: "18px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "0 4px",
                    }}
                  >
                    {totalItems}
                  </span>
                )}
              </button>
              <button
                aria-label="person"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#171818",
                  transition: "color 0.3s",
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "#8c4f10")}
                onMouseOut={(e) => (e.currentTarget.style.color = "#171818")}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>person</span>
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main
          className="flex-grow w-full mx-auto"
          style={{
            paddingTop: "128px",
            paddingBottom: "96px",
            paddingLeft: "clamp(16px, 5vw, 64px)",
            paddingRight: "clamp(16px, 5vw, 64px)",
            maxWidth: "1280px",
          }}
        >
          {/* Page Header */}
          <header style={{ marginBottom: "clamp(48px, 6vw, 64px)" }}>
            <h1
              style={{
                fontFamily: "'Geist', sans-serif",
                fontSize: "clamp(32px, 5vw, 48px)",
                fontWeight: 600,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "#171818",
                marginBottom: "16px",
              }}
            >
              Collection: Portable Audio
            </h1>
            <p
              style={{
                fontFamily: "'Quicksand', sans-serif",
                fontSize: "18px",
                lineHeight: 1.6,
                color: "#444748",
                maxWidth: "672px",
              }}
            >
              Precision engineered sound wrapped in tactile, anodized finishes. Discover our flagship portable speakers
              designed to blend seamlessly into your minimalist lifestyle.
            </p>
          </header>

          {/* Mobile Filter Buttons */}
          <div className="md:hidden" style={{ marginBottom: "32px" }}>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="filter-btn"
                  style={{
                    fontFamily: "'Quicksand', sans-serif",
                    fontSize: "14px",
                    fontWeight: 600,
                    padding: "8px 16px",
                    borderRadius: "9999px",
                    border: `1.5px solid ${activeCategory === cat ? "#171818" : "#c4c7c7"}`,
                    backgroundColor: activeCategory === cat ? "#171818" : "transparent",
                    color: activeCategory === cat ? "#fff" : "#444748",
                    cursor: "pointer",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout: Sidebar + Product Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "24px",
            }}
            className="md:grid"
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: "24px",
              }}
              className="md:grid-cols-12"
            >
              {/* Filters Sidebar */}
              <aside
                className="hidden md:block"
                style={{
                  gridColumn: "span 3",
                  paddingRight: "32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0",
                }}
              >
                {/* Color Filter */}
                <div
                  style={{
                    borderBottom: "1px solid #ebe7e7",
                    paddingBottom: "32px",
                    marginBottom: "40px",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "'Geist', sans-serif",
                      fontSize: "24px",
                      fontWeight: 500,
                      color: "#171818",
                      marginBottom: "24px",
                    }}
                  >
                    Color
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {[
                      { label: "Charcoal", hex: "#2C2C2C" },
                      { label: "Copper", hex: "#B87333" },
                    ].map(({ label, hex }) => (
                      <label
                        key={label}
                        style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}
                        onClick={() => setActiveColor(activeColor === label ? "All" : label)}
                      >
                        <input
                          type="checkbox"
                          className="form-checkbox"
                          checked={activeColor === label}
                          onChange={() => setActiveColor(activeColor === label ? "All" : label)}
                          style={{ width: "20px", height: "20px", borderRadius: "4px", cursor: "pointer" }}
                        />
                        <span
                          style={{
                            fontFamily: "'Quicksand', sans-serif",
                            fontSize: "16px",
                            color: "#1c1b1b",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <span
                            style={{
                              width: "16px",
                              height: "16px",
                              borderRadius: "9999px",
                              backgroundColor: hex,
                              boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                              display: "inline-block",
                            }}
                          />
                          {label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Category Filter */}
                <div
                  style={{
                    borderBottom: "1px solid #ebe7e7",
                    paddingBottom: "32px",
                    marginBottom: "40px",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "'Geist', sans-serif",
                      fontSize: "24px",
                      fontWeight: 500,
                      color: "#171818",
                      marginBottom: "24px",
                    }}
                  >
                    Category
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {["Smart Speakers", "Portable Subwoofers", "Stereo Pairs"].map((cat) => (
                      <label
                        key={cat}
                        style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}
                        onClick={() => setActiveCategory(activeCategory === cat ? "All" : cat)}
                      >
                        <input
                          type="checkbox"
                          className="form-checkbox"
                          checked={activeCategory === cat}
                          onChange={() => setActiveCategory(activeCategory === cat ? "All" : cat)}
                          style={{ width: "20px", height: "20px", borderRadius: "4px", cursor: "pointer" }}
                        />
                        <span
                          style={{
                            fontFamily: "'Quicksand', sans-serif",
                            fontSize: "16px",
                            color: "#1c1b1b",
                          }}
                        >
                          {cat}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range Filter */}
                <div style={{ paddingBottom: "32px" }}>
                  <h3
                    style={{
                      fontFamily: "'Geist', sans-serif",
                      fontSize: "24px",
                      fontWeight: 500,
                      color: "#171818",
                      marginBottom: "24px",
                    }}
                  >
                    Price Range
                  </h3>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <div style={{ position: "relative", width: "100%" }}>
                      <span
                        style={{
                          position: "absolute",
                          left: "0",
                          bottom: "8px",
                          color: "#444748",
                          fontFamily: "'Quicksand', sans-serif",
                          fontSize: "16px",
                        }}
                      >
                        $
                      </span>
                      <input
                        type="text"
                        placeholder="Min"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        className="price-input"
                        style={{ paddingLeft: "16px" }}
                      />
                    </div>
                    <span style={{ color: "#5f5e5e", flexShrink: 0 }}>-</span>
                    <div style={{ position: "relative", width: "100%" }}>
                      <span
                        style={{
                          position: "absolute",
                          left: "0",
                          bottom: "8px",
                          color: "#444748",
                          fontFamily: "'Quicksand', sans-serif",
                          fontSize: "16px",
                        }}
                      >
                        $
                      </span>
                      <input
                        type="text"
                        placeholder="Max"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        className="price-input"
                        style={{ paddingLeft: "16px" }}
                      />
                    </div>
                  </div>
                </div>
              </aside>

              {/* Product Grid */}
              <div
                ref={gridRef}
                style={{ gridColumn: "span 9" }}
              >
                {filteredProducts.length === 0 ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "80px 0",
                      color: "#444748",
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: "48px", marginBottom: "16px", color: "#c4c7c7" }}>
                      search_off
                    </span>
                    <p style={{ fontFamily: "'Geist', sans-serif", fontSize: "20px", fontWeight: 500, color: "#171818" }}>
                      No products found
                    </p>
                    <p style={{ fontFamily: "'Quicksand', sans-serif", fontSize: "16px", color: "#444748", marginTop: "8px" }}>
                      Try adjusting your filters
                    </p>
                    <button
                      onClick={() => {
                        setActiveCategory("All");
                        setActiveColor("All");
                        setMinPrice("");
                        setMaxPrice("");
                      }}
                      style={{
                        marginTop: "24px",
                        padding: "12px 24px",
                        backgroundColor: "#171818",
                        color: "#fff",
                        border: "none",
                        borderRadius: "9999px",
                        fontFamily: "'Quicksand', sans-serif",
                        fontSize: "16px",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <div
                    className={`grid-reveal ${gridVisible ? "visible" : ""}`}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                      columnGap: "32px",
                      rowGap: "64px",
                    }}
                  >
                    {filteredProducts.map((product, index) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        index={index}
                        isAdded={!!addedItems[product.id]}
                        onAddToCart={() => handleAddToCart(product)}
                        onViewDetails={() => router.push("/product")}
                        isVisible={gridVisible}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer
          style={{
            backgroundColor: "#1c1b1b",
            color: "#c8c6c5",
            padding: "48px clamp(16px, 5vw, 64px)",
            fontFamily: "'Quicksand', sans-serif",
          }}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <span
              style={{
                fontFamily: "'Geist', sans-serif",
                fontSize: "20px",
                fontWeight: 700,
                color: "#fdf8f8",
              }}
            >
              AURA
            </span>
            <p style={{ fontSize: "14px", color: "#747878" }}>
              © 2024 AURA. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}

function ProductCard({
  product,
  index,
  isAdded,
  onAddToCart,
  onViewDetails,
  isVisible,
}: {
  product: {
    id: string;
    name: string;
    subtitle: string;
    price: number;
    color: string;
    category: string;
    badge: string | null;
    image: string;
  };
  index: number;
  isAdded: boolean;
  onAddToCart: () => void;
  onViewDetails: () => void;
  isVisible: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className="card-hover"
      style={{
        cursor: "pointer",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container */}
      <div
        className="card-img-wrapper"
        onClick={onViewDetails}
        style={{
          position: "relative",
          aspectRatio: "4/5",
          backgroundColor: "#f1edec",
          marginBottom: "24px",
          overflow: "hidden",
          borderRadius: "4px",
          boxShadow: hovered
            ? "0 40px 40px rgba(44,44,44,0.08)"
            : "0 40px 40px rgba(44,44,44,0.04)",
          transition: "box-shadow 0.5s ease",
        }}
      >
        <img
          src={product.image}
          alt={`${product.name} ${product.subtitle}`}
          className="card-img"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            transform: hovered ? "scale(1.08)" : "scale(1)",
            transition: "transform 0.7s ease-out",
          }}
        />
        {product.badge && (
          <div
            style={{
              position: "absolute",
              top: "16px",
              left: "16px",
              backgroundColor: "#FFBF00",
              color: "#2c2c2c",
              fontFamily: "'Geist', sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.05em",
              padding: "4px 12px",
              borderRadius: "9999px",
              textTransform: "uppercase",
            }}
          >
            {product.badge}
          </div>
        )}
        {/* Hover overlay with quick actions */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(23,24,24,0.0)",
            display: "flex",
            alignItems: "flex-end",
            padding: "16px",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails();
            }}
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "rgba(253,248,248,0.92)",
              color: "#171818",
              border: "none",
              borderRadius: "4px",
              fontFamily: "'Quicksand', sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
              letterSpacing: "0.02em",
            }}
          >
            View Details
          </button>
        </div>
      </div>

      {/* Card Info */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <h2
          style={{
            fontFamily: "'Geist', sans-serif",
            fontSize: "20px",
            fontWeight: 500,
            color: "#171818",
            lineHeight: 1.3,
          }}
          onClick={onViewDetails}
        >
          {product.name}
        </h2>
        <p
          style={{
            fontFamily: "'Quicksand', sans-serif",
            fontSize: "16px",
            color: "#444748",
          }}
        >
          {product.subtitle}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "8px",
          }}
        >
          <span
            style={{
              fontFamily: "'Geist', sans-serif",
              fontSize: "18px",
              fontWeight: 500,
              color: "#171818",
            }}
          >
            ${product.price}
          </span>

          <button
            onClick={onAddToCart}
            className="btn-lift"
            style={{
              padding: "10px 20px",
              backgroundColor: isAdded ? "#2c2c2c" : "#171818",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              fontFamily: "'Quicksand', sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
              letterSpacing: "0.02em",
              transition: "background-color 0.2s, transform 0.2s, box-shadow 0.2s",
              minWidth: "120px",
            }}
          >
            {isAdded ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}