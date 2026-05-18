"use client";

import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import { useState, useEffect, useRef } from "react";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, removeItem, clearCart, totalItems, totalPrice } = useCart();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pin: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const shippingCost = deliveryMethod === "express" ? 99 : totalPrice > 500 ? 0 : 99;
  const orderTotal = totalPrice + shippingCost;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Enter a valid email";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(form.phone)) newErrors.phone = "Enter a valid 10-digit phone number";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    if (!form.pin.trim()) newErrors.pin = "PIN code is required";
    else if (!/^\d{6}$/.test(form.pin)) newErrors.pin = "Enter a valid 6-digit PIN code";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "phone" || name === "pin") {
      if (!/^\d*$/.test(value)) return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handlePlaceOrder = async () => {
    if (!validate()) return;
    if (items.length === 0) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: orderTotal }),
      });
      const order = await res.json();

      const options = {
        key: "rzp_test_",
        amount: order.amount,
        currency: "INR",
        name: "TestBrand",
        description: "Order Payment",
        order_id: order.id,
        handler: function () {
          clearCart();
          router.push("/");
        },
        prefill: {
          name: form.fullName,
          email: form.email,
          contact: form.phone,
        },
        theme: { color: "#B87333" },
      };

      if (typeof window !== "undefined" && (window as any).Razorpay) {
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      } else {
        clearCart();
        router.push("/");
      }
    } catch (err) {
      console.error("Payment error", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Quicksand:wght@300..700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <div
          className="page-enter min-h-screen flex flex-col items-center justify-center bg-[#fdf8f8]"
          style={{ fontFamily: "Quicksand, sans-serif" }}
        >
          <span className="material-symbols-outlined text-[80px] text-[#747878] mb-6" style={{ fontVariationSettings: "'FILL' 0" }}>
            shopping_cart
          </span>
          <h2 className="text-[32px] font-semibold text-[#171818] mb-4" style={{ fontFamily: "Geist, sans-serif" }}>
            Your cart is empty
          </h2>
          <p className="text-[#444748] mb-8 text-[18px]">Add some items to your cart before checking out.</p>
          <button
            onClick={() => router.push("/shop")}
            className="bg-[#B87333] text-white font-semibold text-[18px] py-4 px-10 rounded-full transition-colors hover:bg-[#8c4f10] flex items-center btn-lift"
            style={{ fontFamily: "Geist, sans-serif" }}
          >
            Start Shopping
            <span className="material-symbols-outlined ml-2" style={{ fontVariationSettings: "'FILL' 0" }}>arrow_forward</span>
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Quicksand:wght@300..700&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />

      <style>{`
        .custom-input {
          width: 100%;
          background: transparent;
          border: 0;
          border-bottom: 1px solid #5f5e5e;
          padding: 12px 0;
          font-family: Quicksand, sans-serif;
          font-size: 16px;
          color: #1c1b1b;
          outline: none;
          transition: border-color 0.2s;
        }
        .custom-input:focus {
          border-bottom-color: #171818;
        }
        .custom-input.error-border {
          border-bottom-color: #ba1a1a;
        }
        .ambient-shadow {
          box-shadow: 0 40px 40px rgba(44, 44, 44, 0.04);
        }
        .page-enter {
          animation: fadeIn 0.5s ease forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .btn-lift {
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .btn-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(44,44,44,0.18);
        }
        .card-hover {
          transition: box-shadow 0.2s, transform 0.2s;
        }
        .card-hover:hover {
          box-shadow: 0 40px 40px rgba(44, 44, 44, 0.08);
          transform: translateY(-2px);
        }
      `}</style>

      <div
        className="page-enter bg-[#fdf8f8] text-[#1c1b1b] min-h-screen flex flex-col pt-20"
        style={{ fontFamily: "Quicksand, sans-serif" }}
      >
        {/* Header */}
        <header
          className="fixed top-0 w-full z-50 backdrop-blur-lg"
          style={{
            background: "rgba(253,248,248,0.8)",
            boxShadow: "0 40px 40px rgba(44,44,44,0.04)",
          }}
        >
          <div className="flex justify-between items-center px-4 md:px-16 h-20 max-w-[1280px] mx-auto">
            <a
              onClick={() => router.push("/")}
              className="cursor-pointer font-bold tracking-tight text-[#171818] text-[24px]"
              style={{ fontFamily: "Geist, sans-serif" }}
            >
              TestBrand
            </a>
            <div className="flex items-center space-x-2 text-[#444748]">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0" }}>lock</span>
              <span className="text-[16px]">Secure Checkout</span>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-16 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16">

            {/* Left Column */}
            <div className="lg:col-span-7 space-y-12">
              <h1
                className="text-[32px] md:text-[48px] font-semibold text-[#171818] mb-8"
                style={{ fontFamily: "Geist, sans-serif", letterSpacing: "-0.02em" }}
              >
                Checkout
              </h1>

              {/* Step 1: Shipping Address */}
              <section>
                <div className="flex items-center justify-between mb-6 border-b border-[#c4c7c7]/30 pb-4">
                  <h2
                    className="text-[32px] font-medium text-[#171818]"
                    style={{ fontFamily: "Geist, sans-serif" }}
                  >
                    1. Shipping
                  </h2>
                </div>
                <div className="space-y-6">
                  {/* Full Name */}
                  <div>
                    <label
                      className="text-[12px] font-semibold tracking-[0.05em] text-[#444748] block mb-1 uppercase"
                      style={{ fontFamily: "Geist, sans-serif" }}
                    >
                      Full Name
                    </label>
                    <input
                      className={`custom-input${errors.fullName ? " error-border" : ""}`}
                      name="fullName"
                      placeholder="Jane Doe"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange}
                    />
                    {errors.fullName && (
                      <p className="text-[#ba1a1a] text-sm mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      className="text-[12px] font-semibold tracking-[0.05em] text-[#444748] block mb-1 uppercase"
                      style={{ fontFamily: "Geist, sans-serif" }}
                    >
                      Email
                    </label>
                    <input
                      className={`custom-input${errors.email ? " error-border" : ""}`}
                      name="email"
                      placeholder="jane@example.com"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <p className="text-[#ba1a1a] text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      className="text-[12px] font-semibold tracking-[0.05em] text-[#444748] block mb-1 uppercase"
                      style={{ fontFamily: "Geist, sans-serif" }}
                    >
                      Phone
                    </label>
                    <input
                      className={`custom-input${errors.phone ? " error-border" : ""}`}
                      name="phone"
                      placeholder="10-digit mobile number"
                      type="tel"
                      maxLength={10}
                      value={form.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && (
                      <p className="text-[#ba1a1a] text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>

                  {/* Address */}
                  <div>
                    <label
                      className="text-[12px] font-semibold tracking-[0.05em] text-[#444748] block mb-1 uppercase"
                      style={{ fontFamily: "Geist, sans-serif" }}
                    >
                      Street Address
                    </label>
                    <input
                      className={`custom-input${errors.address ? " error-border" : ""}`}
                      name="address"
                      placeholder="123 Main Street"
                      type="text"
                      value={form.address}
                      onChange={handleChange}
                    />
                    {errors.address && (
                      <p className="text-[#ba1a1a] text-sm mt-1">{errors.address}</p>
                    )}
                  </div>

                  {/* City, State, PIN */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-1">
                      <label
                        className="text-[12px] font-semibold tracking-[0.05em] text-[#444748] block mb-1 uppercase"
                        style={{ fontFamily: "Geist, sans-serif" }}
                      >
                        City
                      </label>
                      <input
                        className={`custom-input${errors.city ? " error-border" : ""}`}
                        name="city"
                        placeholder="Mumbai"
                        type="text"
                        value={form.city}
                        onChange={handleChange}
                      />
                      {errors.city && (
                        <p className="text-[#ba1a1a] text-sm mt-1">{errors.city}</p>
                      )}
                    </div>
                    <div>
                      <label
                        className="text-[12px] font-semibold tracking-[0.05em] text-[#444748] block mb-1 uppercase"
                        style={{ fontFamily: "Geist, sans-serif" }}
                      >
                        State
                      </label>
                      <input
                        className={`custom-input${errors.state ? " error-border" : ""}`}
                        name="state"
                        placeholder="Maharashtra"
                        type="text"
                        value={form.state}
                        onChange={handleChange}
                      />
                      {errors.state && (
                        <p className="text-[#ba1a1a] text-sm mt-1">{errors.state}</p>
                      )}
                    </div>
                    <div>
                      <label
                        className="text-[12px] font-semibold tracking-[0.05em] text-[#444748] block mb-1 uppercase"
                        style={{ fontFamily: "Geist, sans-serif" }}
                      >
                        PIN Code
                      </label>
                      <input
                        className={`custom-input${errors.pin ? " error-border" : ""}`}
                        name="pin"
                        placeholder="400001"
                        type="text"
                        maxLength={6}
                        value={form.pin}
                        onChange={handleChange}
                      />
                      {errors.pin && (
                        <p className="text-[#ba1a1a] text-sm mt-1">{errors.pin}</p>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* Step 2: Delivery Method */}
              <section>
                <div className="flex items-center justify-between mb-6 border-b border-[#c4c7c7]/30 pb-4">
                  <h2
                    className="text-[32px] font-medium text-[#171818]"
                    style={{ fontFamily: "Geist, sans-serif" }}
                  >
                    2. Delivery Method
                  </h2>
                </div>
                <div className="space-y-4">
                  <label
                    className="flex items-center justify-between p-6 border border-[#c4c7c7] rounded-lg cursor-pointer hover:bg-[#f7f3f2] transition-colors"
                    style={{ borderRadius: "0.5rem" }}
                  >
                    <div className="flex items-center space-x-4">
                      <input
                        checked={deliveryMethod === "standard"}
                        className="h-5 w-5 border-[#747878]"
                        name="shipping"
                        type="radio"
                        value="standard"
                        onChange={() => setDeliveryMethod("standard")}
                        style={{ accentColor: "#8c4f10" }}
                      />
                      <div>
                        <span className="block font-medium text-[#171818] text-[18px]" style={{ fontFamily: "Geist, sans-serif" }}>
                          Standard Delivery
                        </span>
                        <span className="block text-[#444748] text-sm mt-1">3-5 Business Days</span>
                      </div>
                    </div>
                    <span className="font-medium text-[#171818] text-[18px]" style={{ fontFamily: "Geist, sans-serif" }}>
                      {totalPrice > 500 ? "Free" : "₹99"}
                    </span>
                  </label>

                  <label
                    className="flex items-center justify-between p-6 border border-[#c4c7c7] rounded-lg cursor-pointer hover:bg-[#f7f3f2] transition-colors"
                    style={{ borderRadius: "0.5rem" }}
                  >
                    <div className="flex items-center space-x-4">
                      <input
                        checked={deliveryMethod === "express"}
                        className="h-5 w-5 border-[#747878]"
                        name="shipping"
                        type="radio"
                        value="express"
                        onChange={() => setDeliveryMethod("express")}
                        style={{ accentColor: "#8c4f10" }}
                      />
                      <div>
                        <span className="block font-medium text-[#171818] text-[18px]" style={{ fontFamily: "Geist, sans-serif" }}>
                          Express Delivery
                        </span>
                        <span className="block text-[#444748] text-sm mt-1">1-2 Business Days</span>
                      </div>
                    </div>
                    <span className="font-medium text-[#171818] text-[18px]" style={{ fontFamily: "Geist, sans-serif" }}>
                      ₹99.00
                    </span>
                  </label>
                </div>
              </section>

              {/* Step 3: Payment Info */}
              <section>
                <div className="flex items-center justify-between mb-6 border-b border-[#c4c7c7]/30 pb-4">
                  <h2
                    className="text-[32px] font-medium text-[#171818]"
                    style={{ fontFamily: "Geist, sans-serif" }}
                  >
                    3. Payment
                  </h2>
                </div>
                <div
                  className="bg-[#f1edec] p-6 md:p-8 rounded-xl ambient-shadow"
                  style={{ borderRadius: "0.75rem" }}
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="material-symbols-outlined text-[#8c4f10]" style={{ fontVariationSettings: "'FILL' 0" }}>
                      credit_card
                    </span>
                    <span className="text-[#444748] text-[16px]">Payment will be processed securely via Razorpay</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="material-symbols-outlined text-[#8c4f10]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      lock
                    </span>
                    <span className="text-[#444748] text-sm">256-bit SSL encrypted. Your payment info is safe.</span>
                  </div>
                </div>
              </section>

              {/* Mobile Checkout Button */}
              <div className="block lg:hidden pt-8 border-t border-[#c4c7c7]/30">
                <button
                  onClick={handlePlaceOrder}
                  disabled={isLoading}
                  className="w-full bg-[#B87333] hover:bg-[#8c4f10] text-white font-semibold text-[18px] py-4 px-8 rounded-full transition-colors flex items-center justify-center btn-lift"
                  style={{ fontFamily: "Geist, sans-serif", borderRadius: "9999px" }}
                >
                  {isLoading ? "Processing..." : "Place Order / Pay Now"}
                  {!isLoading && (
                    <span className="material-symbols-outlined ml-2" style={{ fontVariationSettings: "'FILL' 0" }}>
                      arrow_forward
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5 hidden lg:block">
              <div
                className="sticky top-28 bg-[#ffffff] ambient-shadow rounded-2xl p-8"
                style={{ borderRadius: "1rem" }}
              >
                <h3
                  className="text-[32px] font-medium text-[#171818] mb-6"
                  style={{ fontFamily: "Geist, sans-serif" }}
                >
                  Order Summary
                </h3>

                {/* Items List */}
                <div className="space-y-6 mb-8 border-b border-[#c4c7c7]/30 pb-8">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-start space-x-6">
                      <div
                        className="w-24 h-24 bg-[#f1edec] rounded-lg overflow-hidden flex-shrink-0"
                        style={{ borderRadius: "0.5rem" }}
                      >
                        {item.image ? (
                          <img
                            alt={item.name}
                            className="w-full h-full object-cover"
                            src={item.image}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-[#e5e2e1]">
                            <span className="material-symbols-outlined text-[#747878]" style={{ fontVariationSettings: "'FILL' 0" }}>
                              image
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between items-start">
                          <h4
                            className="font-medium text-[18px] text-[#171818]"
                            style={{ fontFamily: "Geist, sans-serif" }}
                          >
                            {item.name}
                          </h4>
                          <span
                            className="font-medium text-[18px] text-[#171818]"
                            style={{ fontFamily: "Geist, sans-serif" }}
                          >
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                        {item.color && (
                          <p className="text-[#444748] text-sm mt-1">{item.color}</p>
                        )}
                        {item.size && (
                          <p className="text-[#444748] text-sm mt-0.5">Size: {item.size}</p>
                        )}
                        <p className="text-[#444748] text-sm mt-1">Qty: {item.quantity}</p>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-[#ba1a1a] text-xs mt-2 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pricing Breakdown */}
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center">
                    <span className="text-[#444748] text-[16px]">Subtotal ({totalItems} items)</span>
                    <span
                      className="font-medium text-[18px] text-[#171818]"
                      style={{ fontFamily: "Geist, sans-serif" }}
                    >
                      ₹{totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#444748] text-[16px]">Shipping</span>
                    <span
                      className="font-medium text-[18px] text-[#171818]"
                      style={{ fontFamily: "Geist, sans-serif" }}
                    >
                      {shippingCost === 0 ? (
                        <span className="text-[#8c4f10]">FREE</span>
                      ) : (
                        `₹${shippingCost.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  {totalPrice <= 500 && deliveryMethod === "standard" && (
                    <p className="text-[#444748] text-sm">
                      Add ₹{(500 - totalPrice).toFixed(2)} more for free shipping
                    </p>
                  )}
                  <div className="pt-4 border-t border-[#c4c7c7]/30 flex justify-between items-center">
                    <span
                      className="text-[24px] font-medium text-[#171818]"
                      style={{ fontFamily: "Geist, sans-serif" }}
                    >
                      Total
                    </span>
                    <span
                      className="text-[24px] font-semibold text-[#171818]"
                      style={{ fontFamily: "Geist, sans-serif" }}
                    >
                      ₹{orderTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Place Order Button */}
                <button
                  onClick={handlePlaceOrder}
                  disabled={isLoading}
                  className="w-full bg-[#B87333] hover:bg-[#8c4f10] text-white font-semibold text-[18px] py-4 px-8 rounded-full transition-colors flex items-center justify-center btn-lift"
                  style={{ fontFamily: "Geist, sans-serif", borderRadius: "9999px" }}
                >
                  {isLoading ? "Processing..." : "Place Order / Pay Now"}
                  {!isLoading && (
                    <span className="material-symbols-outlined ml-2" style={{ fontVariationSettings: "'FILL' 0" }}>
                      arrow_forward
                    </span>
                  )}
                </button>

                {/* Security Badge */}
                <div className="mt-6 flex items-center justify-center space-x-2 text-[#444748]">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1", fontSize: "16px" }}>
                    lock
                  </span>
                  <span className="text-sm">Secured by Razorpay · 256-bit SSL</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Order Summary */}
          <div className="block lg:hidden mt-12">
            <div
              className="bg-[#ffffff] ambient-shadow rounded-2xl p-6"
              style={{ borderRadius: "1rem" }}
            >
              <h3
                className="text-[24px] font-medium text-[#171818] mb-6"
                style={{ fontFamily: "Geist, sans-serif" }}
              >
                Order Summary
              </h3>
              <div className="space-y-4 mb-6 border-b border-[#c4c7c7]/30 pb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-start space-x-4">
                    <div
                      className="w-16 h-16 bg-[#f1edec] rounded-lg overflow-hidden flex-shrink-0"
                      style={{ borderRadius: "0.5rem" }}
                    >
                      {item.image ? (
                        <img
                          alt={item.name}
                          className="w-full h-full object-cover"
                          src={item.image}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#e5e2e1]">
                          <span className="material-symbols-outlined text-[#747878]" style={{ fontVariationSettings: "'FILL' 0", fontSize: "20px" }}>
                            image
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between">
                        <span className="font-medium text-[16px] text-[#171818]" style={{ fontFamily: "Geist, sans-serif" }}>
                          {item.name}
                        </span>
                        <span className="font-medium text-[16px] text-[#171818]" style={{ fontFamily: "Geist, sans-serif" }}>
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      <p className="text-[#444748] text-sm mt-1">Qty: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-[#444748]">Subtotal</span>
                  <span className="font-medium text-[#171818]" style={{ fontFamily: "Geist, sans-serif" }}>₹{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#444748]">Shipping</span>
                  <span className="font-medium text-[#171818]" style={{ fontFamily: "Geist, sans-serif" }}>
                    {shippingCost === 0 ? <span className="text-[#8c4f10]">FREE</span> : `₹${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#c4c7c7]/30 flex justify-between">
                  <span className="text-[18px] font-medium text-[#171818]" style={{ fontFamily: "Geist, sans-serif" }}>Total</span>
                  <span className="text-[18px] font-semibold text-[#171818]" style={{ fontFamily: "Geist, sans-serif" }}>₹{orderTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-[#c4c7c7]/30 mt-16 py-8">
          <div className="max-w-[1280px] mx-auto px-4 md:px-16 flex flex-col md:flex-row items-center justify-between gap-4">
            <span
              className="font-bold text-[18px] text-[#171818]"
              style={{ fontFamily: "Geist, sans-serif" }}
            >
              TestBrand
            </span>
            <div className="flex items-center space-x-2 text-[#444748] text-sm">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1", fontSize: "16px" }}>lock</span>
              <span>All transactions are secure and encrypted</span>
            </div>
            <span className="text-[#444748] text-sm">© 2024 TestBrand. All rights reserved.</span>
          </div>
        </footer>
      </div>
    </>
  );
}