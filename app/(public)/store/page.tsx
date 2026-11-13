"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Search,
  Filter,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShoppingCart,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  Button,
  Input,
  Select,
  DemoBadge,
  RatingGrade,
  CircuitMotif,
} from "@/components/ui";
import { ProductCard } from "@/components/features/store/ProductCard";
import { getStoreProducts, getCategories } from "@/lib/services/db";
import { getCartTotals } from "@/lib/services/cart";
import { RefurbishedProduct, Category } from "@/types/database";

export default function StorePage() {
  const [products, setProducts] = useState<RefurbishedProduct[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [selectedGrade, setSelectedGrade] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartTotals, setCartTotals] = useState({ subtotal: 0, itemsCount: 0, savings: 0 });

  const loadData = async () => {
    const [prods, cats] = await Promise.all([getStoreProducts(), getCategories()]);
    setProducts(prods);
    setCategories(cats);
    setCartTotals(getCartTotals());
  };

  useEffect(() => {
    loadData();

    const handleCartUpdate = () => {
      setCartTotals(getCartTotals());
    };
    window.addEventListener("reloop_cart_updated", handleCartUpdate);
    return () => window.removeEventListener("reloop_cart_updated", handleCartUpdate);
  }, []);

  // Unique brands
  const brands = Array.from(new Set(products.map((p) => p.brand))).filter(Boolean);

  // Filter and Sort
  const filteredProducts = products
    .filter((p) => {
      // Category filter
      if (selectedCategory !== "all") {
        const cat = categories.find((c) => c.slug === selectedCategory || c.id === selectedCategory);
        if (cat) {
          // match category by title or keywords
          const matches =
            p.title.toLowerCase().includes(cat.name.toLowerCase().split(" ")[0]) ||
            p.category_id === cat.id;
          if (!matches && selectedCategory !== "all") {
            // loose matching
            if (selectedCategory === "laptops" && !p.title.toLowerCase().includes("thinkpad") && !p.title.toLowerCase().includes("laptop") && !p.title.toLowerCase().includes("notebook") && !p.title.toLowerCase().includes("macbook")) {
              return false;
            }
            if (selectedCategory === "smartphones" && !p.title.toLowerCase().includes("ipad") && !p.title.toLowerCase().includes("phone")) {
              return false;
            }
          }
        }
      }

      // Brand filter
      if (selectedBrand !== "all" && p.brand !== selectedBrand) return false;

      // Grade filter
      if (selectedGrade !== "all" && p.condition_grade !== selectedGrade) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesQuery =
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.model.toLowerCase().includes(q) ||
          (p.specs && JSON.stringify(p.specs).toLowerCase().includes(q));
        if (!matchesQuery) return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price_asc") return a.selling_price - b.selling_price;
      if (sortBy === "price_desc") return b.selling_price - a.selling_price;
      if (sortBy === "grade") return a.condition_grade.localeCompare(b.condition_grade);
      return 0; // featured default
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 relative text-left">
      <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

      {/* Top Header & Cart Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sage-200 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-display uppercase tracking-widest text-forest-700 font-bold">
              Certified Consumer Electronics
            </span>
            <DemoBadge />
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-900 tracking-tight">
            Refurbished Products Store
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-2xl">
            Individually bench tested, rebuilt with genuine replacement components, certified with condition grades, and backed by a comprehensive warranty.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/store/cart">
            <Button
              variant="outline"
              size="md"
              className="relative border-forest-600/30 text-forest-800 hover:bg-forest-50"
              leftIcon={<ShoppingCart className="w-4 h-4 text-forest-700" />}
            >
              <span>View Cart</span>
              {cartTotals.itemsCount > 0 && (
                <span className="ml-2 font-mono text-xs font-bold bg-forest-700 text-white px-2 py-0.5 rounded-full">
                  {cartTotals.itemsCount}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white border border-sage-200 rounded-xl p-5 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Search Box */}
          <div className="md:col-span-6 relative">
            <Input
              placeholder="Search by laptop, MacBook, iPad, Core i5, 16GB RAM..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-xs"
            />
          </div>

          {/* Sort Selector */}
          <div className="md:col-span-3">
            <Select
              options={[
                { value: "featured", label: "Sort: Featured & Recommended" },
                { value: "price_asc", label: "Sort: Price (Low to High)" },
                { value: "price_desc", label: "Sort: Price (High to Low)" },
                { value: "grade", label: "Sort: Condition Grade (A to C)" },
              ]}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            />
          </div>

          {/* Brand Selector */}
          <div className="md:col-span-3">
            <Select
              options={[
                { value: "all", label: "All Brands" },
                ...brands.map((b) => ({ value: b, label: b })),
              ]}
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            />
          </div>
        </div>

        {/* Category Pills & Condition Grade Quick Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-sage-100 text-xs">
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-charcoal-400 text-[11px] mr-1 font-semibold">Category:</span>
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                selectedCategory === "all"
                  ? "bg-forest-700 text-white shadow-xs"
                  : "bg-sage-50 text-charcoal-700 hover:bg-sage-100 border border-sage-200"
              }`}
            >
              All Products ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  selectedCategory === cat.slug
                    ? "bg-forest-700 text-white shadow-xs"
                    : "bg-sage-50 text-charcoal-700 hover:bg-sage-100 border border-sage-200"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Condition Grades */}
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-charcoal-400 text-[11px] mr-1 font-semibold">Grade:</span>
            {["all", "A", "B", "C"].map((grade) => (
              <button
                key={grade}
                onClick={() => setSelectedGrade(grade)}
                className={`px-2.5 py-1 rounded font-mono font-bold text-xs transition-colors ${
                  selectedGrade === grade
                    ? "bg-forest-900 text-white"
                    : "bg-sage-50 text-charcoal-600 hover:bg-sage-100 border border-sage-200"
                }`}
              >
                {grade === "all" ? "All Grades" : `Grade ${grade}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-sage-200 rounded-xl p-12 text-center space-y-3">
          <ShoppingBag className="w-8 h-8 text-charcoal-400 mx-auto" />
          <h3 className="font-display font-bold text-charcoal-900 text-base">
            No Refurbished Products Found
          </h3>
          <p className="text-xs text-charcoal-500 max-w-sm mx-auto">
            Try resetting your search query or category filters to view available certified hardware.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedCategory("all");
              setSelectedBrand("all");
              setSelectedGrade("all");
              setSearchQuery("");
            }}
          >
            Reset Filters
          </Button>
        </div>
      )}

      {/* Trust & Guarantee Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-sage-200 text-xs text-charcoal-600">
        <div className="flex items-start gap-3 bg-white border border-sage-200 rounded-lg p-4 shadow-xs">
          <ShieldCheck className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
          <div>
            <strong className="text-charcoal-900 block font-semibold text-sm">
              Comprehensive 6 to 12 Month Warranty
            </strong>
            <span className="text-xs text-charcoal-600 mt-0.5 block">
              Every certified refurbished device includes full coverage against hardware defects and 7-day hassle-free replacements.
            </span>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-white border border-sage-200 rounded-lg p-4 shadow-xs">
          <CheckCircle2 className="w-5 h-5 text-forest-700 shrink-0 mt-0.5" />
          <div>
            <strong className="text-charcoal-900 block font-semibold text-sm">
              NIST 800-88 Data Sanitization
            </strong>
            <span className="text-xs text-charcoal-600 mt-0.5 block">
              Storage drives undergo complete cryptographic erasure and factory firmware installation. Zero residual contributor data.
            </span>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-white border border-sage-200 rounded-lg p-4 shadow-xs">
          <Sparkles className="w-5 h-5 text-signal shrink-0 mt-0.5" />
          <div>
            <strong className="text-charcoal-900 block font-semibold text-sm">
              Full Refurbishment History Disclosed
            </strong>
            <span className="text-xs text-charcoal-600 mt-0.5 block">
              We publish the exact parts replaced, thermal servicing records, and memory burn-in tests transparently on every product page.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
