"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  CreditCard,
  Truck,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  Building,
  Smartphone,
  Banknote,
  AlertTriangle,
  Info,
} from "lucide-react";
import {
  Button,
  Input,
  Select,
  Checkbox,
  RatingGrade,
  DemoBadge,
  useToast,
} from "@/components/ui";
import {
  getCartItems,
  getCartTotals,
  placeOrder,
  CartItem,
} from "@/lib/services/cart";

export default function CheckoutPage() {
  const router = useRouter();
  const toast = useToast();

  const [items, setItems] = useState<CartItem[]>([]);
  const [totals, setTotals] = useState({ subtotal: 0, itemsCount: 0, savings: 0 });
  const [isClient, setIsClient] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    street: "",
    suite: "",
    city: "",
    state: "Karnataka",
    postalCode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "netbanking" | "cod">("upi");
  const [upiId, setUpiId] = useState("rajesh.kumar@okhdfcbank");
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [cardExpiry, setCardExpiry] = useState("12/28");
  const [cardCvv, setCardCvv] = useState("•••");
  const [selectedBank, setSelectedBank] = useState("HDFC Bank");
  const [acceptTerms, setAcceptTerms] = useState(true);

  // Validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    setIsClient(true);
    const cart = getCartItems();
    const cartTotals = getCartTotals();
    setItems(cart);
    setTotals(cartTotals);
  }, []);

  const handleQuickFill = () => {
    setFormData({
      fullName: "Ananya Sharma",
      email: "ananya.sharma@example.com",
      phone: "+91 98765 43210",
      street: "#42/1, 100 Feet Road, Indiranagar",
      suite: "Apt 302, Green Meadows",
      city: "Bengaluru",
      state: "Karnataka",
      postalCode: "560038",
    });
    setErrors({});
    toast.info("Demo Address Loaded", "Pre-filled sample shipping coordinates.");
  };

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.fullName.trim()) errs.fullName = "Full name is required";
    if (!formData.email.trim() || !formData.email.includes("@"))
      errs.email = "Valid email is required";
    if (!formData.phone.trim()) errs.phone = "Phone number is required";
    if (!formData.street.trim()) errs.street = "Street address is required";
    if (!formData.city.trim()) errs.city = "City is required";
    if (!formData.postalCode.trim() || formData.postalCode.length < 6)
      errs.postalCode = "6-digit PIN code required";
    if (!acceptTerms) errs.terms = "Please accept the demo order terms";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Form Incomplete", "Please complete all required shipping fields.");
      return;
    }

    if (items.length === 0) {
      toast.error("Cart Empty", "Please add products before checking out.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate realistic payment gateway processing
      await new Promise((resolve) => setTimeout(resolve, 1200));

      const order = placeOrder({
        customerName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        shippingAddress: {
          street: formData.street,
          suite: formData.suite,
          city: formData.city,
          state: formData.state,
          postalCode: formData.postalCode,
        },
        paymentMethod,
        items,
        subtotal: totals.subtotal,
      });

      toast.success(
        "Order Confirmed!",
        `Order ${order.orderNumber} successfully registered.`
      );

      router.push(`/order-success?orderId=${encodeURIComponent(order.orderNumber)}`);
    } catch (err) {
      console.error("Order placement failed", err);
      toast.error("Order Failed", "Unable to place order. Please try again.");
      setIsSubmitting(false);
    }
  };

  if (!isClient) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <span className="font-mono text-sm text-charcoal-500">Initializing checkout environment...</span>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-sage-100 border border-sage-200 flex items-center justify-center mx-auto text-forest-700">
          <Truck className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-display font-bold text-charcoal-900">
          No items found in your checkout session
        </h2>
        <p className="text-sm text-charcoal-600 max-w-md mx-auto">
          Your shopping cart is empty. Please select certified refurbished electronics from the store catalog before proceeding to checkout.
        </p>
        <Link href="/store">
          <Button variant="primary" size="md">
            Browse Store Catalog
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-offwhite py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/store/cart"
            className="inline-flex items-center gap-2 text-sm font-display text-charcoal-600 hover:text-forest-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Shopping Cart
          </Link>
          <div className="flex items-center gap-2">
            <DemoBadge />
            <span className="text-xs font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-bold">
              PAYMENT_MODE=demo
            </span>
          </div>
        </div>

        {/* Mandatory Honest Mode Banner */}
        <div className="mb-8 rounded-xl bg-forest-900 text-white p-4 sm:p-5 border border-forest-800 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-forest-800 flex items-center justify-center text-signal shrink-0 border border-forest-700">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-sm tracking-wide text-white">
                    DEMO PAYMENT MODE ACTIVE
                  </span>
                  <span className="text-[10px] font-mono bg-forest-800 text-signal px-2 py-0.5 rounded uppercase font-bold tracking-wider">
                    Test Sandbox
                  </span>
                </div>
                <p className="text-xs text-sage-200 mt-0.5">
                  No real bank or credit card transactions are processed. Orders will be saved with <code className="text-signal font-mono text-[11px]">is_demo = true</code> for end-to-end verification.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleQuickFill}
              className="text-xs font-mono bg-forest-800 hover:bg-forest-700 text-sage-100 hover:text-white px-3 py-1.5 rounded-md border border-forest-700 transition-colors whitespace-nowrap"
            >
              ⚡ Quick-Fill Demo Details
            </button>
          </div>
        </div>

        {/* Main Form & Summary Grid */}
        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Delivery & Payment Details */}
            <div className="lg:col-span-7 space-y-8">
              {/* Shipping Address Section */}
              <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs">
                <div className="flex items-center justify-between pb-4 border-b border-sage-200 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-forest-700 text-white text-xs font-mono font-bold flex items-center justify-center">
                      1
                    </span>
                    <h2 className="text-base font-display font-bold text-charcoal-900">
                      Customer & Shipping Details
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={handleQuickFill}
                    className="text-xs font-mono text-forest-700 hover:underline"
                  >
                    Use Sample Address
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <Input
                      label="Full Name"
                      placeholder="e.g. Rajesh Kumar"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      error={errors.fullName}
                      required
                    />
                  </div>

                  <div>
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="rajesh@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      error={errors.email}
                      required
                    />
                  </div>

                  <div>
                    <Input
                      label="Phone Number"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      error={errors.phone}
                      required
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <Input
                      label="Street Address / House No."
                      placeholder="Flat, House no., Building, Company, Apartment"
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                      error={errors.street}
                      required
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <Input
                      label="Apartment, suite, unit, floor (optional)"
                      placeholder="e.g. Block B, 4th Floor"
                      value={formData.suite}
                      onChange={(e) => setFormData({ ...formData, suite: e.target.value })}
                    />
                  </div>

                  <div>
                    <Input
                      label="City"
                      placeholder="Bengaluru"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      error={errors.city}
                      required
                    />
                  </div>

                  <div>
                    <Input
                      label="State"
                      placeholder="Karnataka"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <Input
                      label="PIN Code"
                      placeholder="560038"
                      maxLength={6}
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      error={errors.postalCode}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-display font-medium text-charcoal-700 mb-1">
                      Country
                    </label>
                    <input
                      type="text"
                      disabled
                      value="India"
                      className="w-full h-10 px-3 bg-sage-50 border border-sage-200 rounded-md text-sm font-display text-charcoal-500 cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Section */}
              <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs">
                <div className="flex items-center justify-between pb-4 border-b border-sage-200 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-forest-700 text-white text-xs font-mono font-bold flex items-center justify-center">
                      2
                    </span>
                    <h2 className="text-base font-display font-bold text-charcoal-900">
                      Payment Method
                    </h2>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-charcoal-500 font-mono">
                    <Lock className="w-3.5 h-3.5 text-forest-700" />
                    <span>256-Bit SSL Demo Gateway</span>
                  </div>
                </div>

                {/* Payment Method Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("upi")}
                    className={`p-3 rounded-lg border text-left flex flex-col justify-between transition-all ${
                      paymentMethod === "upi"
                        ? "border-forest-700 bg-forest-50/50 ring-1 ring-forest-700"
                        : "border-sage-200 hover:border-sage-300 bg-white"
                    }`}
                  >
                    <Smartphone className={`w-5 h-5 mb-2 ${paymentMethod === "upi" ? "text-forest-700" : "text-charcoal-500"}`} />
                    <span className="text-xs font-display font-bold text-charcoal-900 block">
                      UPI
                    </span>
                    <span className="text-[10px] text-charcoal-500">GPay, PhonePe, Paytm</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`p-3 rounded-lg border text-left flex flex-col justify-between transition-all ${
                      paymentMethod === "card"
                        ? "border-forest-700 bg-forest-50/50 ring-1 ring-forest-700"
                        : "border-sage-200 hover:border-sage-300 bg-white"
                    }`}
                  >
                    <CreditCard className={`w-5 h-5 mb-2 ${paymentMethod === "card" ? "text-forest-700" : "text-charcoal-500"}`} />
                    <span className="text-xs font-display font-bold text-charcoal-900 block">
                      Cards
                    </span>
                    <span className="text-[10px] text-charcoal-500">Visa, RuPay, MC</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("netbanking")}
                    className={`p-3 rounded-lg border text-left flex flex-col justify-between transition-all ${
                      paymentMethod === "netbanking"
                        ? "border-forest-700 bg-forest-50/50 ring-1 ring-forest-700"
                        : "border-sage-200 hover:border-sage-300 bg-white"
                    }`}
                  >
                    <Building className={`w-5 h-5 mb-2 ${paymentMethod === "netbanking" ? "text-forest-700" : "text-charcoal-500"}`} />
                    <span className="text-xs font-display font-bold text-charcoal-900 block">
                      Net Banking
                    </span>
                    <span className="text-[10px] text-charcoal-500">All Major Banks</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className={`p-3 rounded-lg border text-left flex flex-col justify-between transition-all ${
                      paymentMethod === "cod"
                        ? "border-forest-700 bg-forest-50/50 ring-1 ring-forest-700"
                        : "border-sage-200 hover:border-sage-300 bg-white"
                    }`}
                  >
                    <Banknote className={`w-5 h-5 mb-2 ${paymentMethod === "cod" ? "text-forest-700" : "text-charcoal-500"}`} />
                    <span className="text-xs font-display font-bold text-charcoal-900 block">
                      Cash on Delivery
                    </span>
                    <span className="text-[10px] text-charcoal-500">Pay at Doorstep</span>
                  </button>
                </div>

                {/* Sub-form based on selection */}
                <div className="bg-sage-50/60 rounded-lg p-4 border border-sage-200 mb-4">
                  {paymentMethod === "upi" && (
                    <div className="space-y-3">
                      <Input
                        label="Virtual Payment Address (VPA / UPI ID)"
                        placeholder="username@okhdfcbank"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        helperText="Demo simulation: A simulated authorization request will be auto-approved."
                      />
                      <div className="flex items-center gap-2 text-xs font-mono text-charcoal-500">
                        <span className="px-2 py-0.5 rounded bg-white border border-sage-200">Google Pay</span>
                        <span className="px-2 py-0.5 rounded bg-white border border-sage-200">PhonePe</span>
                        <span className="px-2 py-0.5 rounded bg-white border border-sage-200">Paytm</span>
                        <span className="px-2 py-0.5 rounded bg-white border border-sage-200">BHIM</span>
                      </div>
                    </div>
                  )}

                  {paymentMethod === "card" && (
                    <div className="space-y-3">
                      <Input
                        label="Card Number (Demo Simulated)"
                        placeholder="4242 4242 4242 4242"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <Input
                          label="Expiry (MM/YY)"
                          placeholder="12/28"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                        />
                        <Input
                          label="CVV"
                          placeholder="123"
                          type="password"
                          maxLength={3}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                        />
                      </div>
                      <p className="text-[11px] text-charcoal-500 font-mono">
                        No financial charges are incurred. You can enter any demo test digits.
                      </p>
                    </div>
                  )}

                  {paymentMethod === "netbanking" && (
                    <div className="space-y-3">
                      <label className="block text-xs font-display font-medium text-charcoal-700">
                        Select Bank
                      </label>
                      <select
                        value={selectedBank}
                        onChange={(e) => setSelectedBank(e.target.value)}
                        aria-label="Select Bank"
                        className="w-full h-10 px-3 bg-white border border-sage-300 rounded-md text-sm font-display text-charcoal-900 focus:outline-none focus:ring-1 focus:ring-forest-700"
                      >
                        <option value="HDFC Bank">HDFC Bank</option>
                        <option value="ICICI Bank">ICICI Bank</option>
                        <option value="State Bank of India">State Bank of India</option>
                        <option value="Axis Bank">Axis Bank</option>
                        <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                      </select>
                      <p className="text-[11px] text-charcoal-500 font-mono">
                        Demo NetBanking portal will mark this order as instantaneously paid.
                      </p>
                    </div>
                  )}

                  {paymentMethod === "cod" && (
                    <div className="text-xs text-charcoal-700 space-y-1">
                      <p className="font-bold">Doorstep Cash / QR Payment</p>
                      <p className="text-charcoal-500">
                        Pay via UPI QR or Cash upon physical delivery after inspecting the device seal.
                      </p>
                    </div>
                  )}
                </div>

                {/* Terms Checkbox */}
                <div className="pt-2">
                  <Checkbox
                    id="acceptTerms"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    label={
                      <span className="text-xs text-charcoal-700">
                        I understand this is a <strong className="text-forest-900">ReLoop Demo Environment</strong> checkout with <code className="font-mono bg-sage-100 px-1 rounded text-[11px]">PAYMENT_MODE=demo</code>. Devices are covered under ReLoop&apos;s 90-day warranty policy.
                      </span>
                    }
                  />
                  {errors.terms && (
                    <span className="text-xs text-red-600 block mt-1">{errors.terms}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary & Placement */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-xl border border-sage-200 p-6 shadow-xs sticky top-28 space-y-6">
                <div>
                  <h2 className="text-lg font-display font-bold text-charcoal-900">
                    Order Summary
                  </h2>
                  <p className="text-xs text-charcoal-500 mt-0.5">
                    {totals.itemsCount} {totals.itemsCount === 1 ? "device" : "devices"} being ordered
                  </p>
                </div>

                {/* Items Mini List */}
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1 divide-y divide-sage-100">
                  {items.map(({ product, quantity }) => (
                    <div key={product.id} className="pt-3 first:pt-0 flex items-center gap-3">
                      <div className="w-14 h-14 rounded-md overflow-hidden bg-sage-50 border border-sage-200 shrink-0 relative">
                        <Image
                          src={
                            product.images?.[0] ||
                            "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80"
                          }
                          alt={product.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <RatingGrade grade={product.condition_grade} size="sm" />
                          <span className="text-[10px] font-mono text-charcoal-400 truncate">
                            {product.brand}
                          </span>
                        </div>
                        <p className="text-xs font-display font-bold text-charcoal-900 truncate mt-0.5">
                          {product.title}
                        </p>
                        <p className="text-[11px] font-mono text-charcoal-500">
                          Qty: {quantity} × ₹{product.selling_price.toLocaleString("en-IN")}
                        </p>
                      </div>
                      <div className="text-right font-mono font-bold text-xs text-forest-900 shrink-0">
                        ₹{(product.selling_price * quantity).toLocaleString("en-IN")}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Calculation Table */}
                <div className="space-y-2.5 text-sm border-t border-b border-sage-200 py-4 font-display">
                  <div className="flex justify-between text-charcoal-600">
                    <span>Subtotal</span>
                    <span className="font-mono text-charcoal-900">
                      ₹{totals.subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {totals.savings > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Total Savings</span>
                      <span className="font-mono font-bold">
                        -₹{totals.savings.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between text-charcoal-600">
                    <span className="flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-forest-700" />
                      Carbon-Neutral Shipping
                    </span>
                    <span className="font-mono text-emerald-700 font-bold">
                      FREE
                    </span>
                  </div>

                  <div className="flex justify-between text-charcoal-600">
                    <span>GST (18% Included)</span>
                    <span className="font-mono text-charcoal-500 text-xs">
                      ₹{Math.round((totals.subtotal * 0.18) / 1.18).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-base font-display font-bold text-charcoal-900 block">
                      Total Payable
                    </span>
                    <span className="text-[11px] text-charcoal-500 font-mono">
                      DEMO CURRENCY (₹ INR)
                    </span>
                  </div>
                  <span className="text-2xl font-mono font-bold text-forest-900">
                    ₹{totals.subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* Submit Order Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full justify-center shadow-sm"
                  isLoading={isSubmitting}
                  disabled={isSubmitting}
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                >
                  {isSubmitting ? "Processing Demo Order..." : `Place Order (₹${totals.subtotal.toLocaleString("en-IN")})`}
                </Button>

                {/* Trust Seal */}
                <div className="bg-sage-50 rounded-lg p-3 border border-sage-200 text-center space-y-1">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-display font-bold text-forest-900">
                    <ShieldCheck className="w-4 h-4 text-forest-700" />
                    <span>ReLoop Circular Quality Guarantee</span>
                  </div>
                  <p className="text-[11px] text-charcoal-500">
                    Each device comes cleaned, inspected, sanitized, and sealed with diagnostic log reports.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
