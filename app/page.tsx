"use client";
import { useRouter } from "next/navigation";
export default function Home() {
  const router = useRouter();
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "24px", background: "#fdf8f8", color: "#1c1b1b", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: "3rem", fontWeight: 800, color: "#171818" }}>TestBrand</h1>
      <p style={{ fontSize: "1.25rem", opacity: 0.7 }}>Premium TestBrand</p>
      <button onClick={() => router.push("/shop")} style={{ background: "#171818", color: "#fff", padding: "16px 40px", borderRadius: "8px", border: "none", fontSize: "1rem", fontWeight: 600, cursor: "pointer" }}>
        Shop Now
      </button>
    </div>
  );
}