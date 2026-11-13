"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  ShoppingCart,
  Truck,
  RotateCcw,
  Sparkles,
  Info,
  Check,
  DollarSign,
  Package,
} from "lucide-react";
import {
  Button,
  RatingGrade,
  DemoBadge,
  CircuitMotif,
  ImageGallery,
  useToast,
} from "@/components/ui";
import { getProductBySlug, getStoreProducts } from "@/lib/services/db";
import { addToCart } from "@/lib/services/cart";
import { RefurbishedProduct } from "@/types/database";
import { ProductCard } from "@/components/features/store/ProductCard";

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const router = useRouter();
  const toast = useToast();
  const [product, setProduct] = useState<RefurbishedProduct | null>(null);
  const [related, setRelated] = useState<RefurbishedProduct[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      const found = await getProductBySlug(params.slug);
      if (found) {
        setProduct(found);
        const all = await getStoreProducts();
        setRelated(all.filter((p) => p.slug !== found.slug).slice(0, 3));
      }
      setIsLoading(false);
    }
    load();
  }, [params.slug]);

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <span className="font-mono text-sm text-charcoal-500">Loading certified product specifications...</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="text-2xl font-display font-bold text-charcoal-900">
          Product Not Found
        </h2>
        <p className="text-sm text-charcoal-600">
          The requested refurbished product listing is no longer available in the store catalog.
        </p>
        <Link href="/store">
          <Button variant="primary" size="md">
            Return to Store
          </Button>
        </Link>
      </div>
    );
  }

  const galleryImages = (product.images || [
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80",
  ]).map((url, idx) => ({
    id: `img-${idx}`,
    url,
    alt: `${product.title} - View ${idx + 1}`,
  }));

  const discountPercent = product.original_price
    ? Math.round(((product.original_price - product.selling_price) / product.original_price) * 100)
    : 0;

  const savingsAmount = product.original_price
    ? product.original_price - product.selling_price
    : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    toast.success("Added to Cart", `${quantity}x ${product.title} added to your cart.`);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    router.push("/store/cart");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 text-left relative">
      <CircuitMotif variant="corner" className="opacity-10 pointer-events-none" />

      {/* Breadcrumb & Navigation */}
      <div className="flex items-center justify-between border-b border-sage-200 pb-4 text-xs font-mono">
        <div className="flex items-center gap-2 text-charcoal-500">
          <Link href="/" className="hover:text-forest-700">Home</Link>
          <span>/</span>
          <Link href="/store" className="hover:text-forest-700">Refurbished Store</Link>
          <span>/</span>
          <span className="text-charcoal-800 font-semibold truncate max-w-xs">{product.brand} {product.model}</span>
        </div>

        <Link href="/store">
          <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}>
            Back to Catalog
          </Button>
        </Link>
      </div>

      {/* Main Product Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white border border-sage-200 rounded-2xl p-6 shadow-xs">
            <ImageGallery images={galleryImages} />
          </div>

          {/* Trust Guarantees Strip */}
          <div className="grid grid-cols-3 gap-3 text-center text-xs">
            <div className="bg-white p-3 rounded-xl border border-sage-200 shadow-xs">
              <ShieldCheck className="w-4 h-4 text-forest-700 mx-auto mb-1" />
              <span className="font-bold text-charcoal-900 block">{product.warranty_months}M Warranty</span>
              <span className="text-[10px] text-charcoal-500">Full Coverage</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-sage-200 shadow-xs">
              <RotateCcw className="w-4 h-4 text-forest-700 mx-auto mb-1" />
              <span className="font-bold text-charcoal-900 block">7-Day Return</span>
              <span className="text-[10px] text-charcoal-500">Zero-Risk Trial</span>
            </div>
            <div className="bg-white p-3 rounded-xl border border-sage-200 shadow-xs">
              <Truck className="w-4 h-4 text-forest-700 mx-auto mb-1" />
              <span className="font-bold text-charcoal-900 block">Free Shipping</span>
              <span className="text-[10px] text-charcoal-500">Fast Doorstep Delivery</span>
            </div>
          </div>
        </div>

        {/* Right: Product Details & Purchase Actions */}
        <div className="lg:col-span-6 space-y-6">
          {/* Header & Badges */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <RatingGrade grade={product.condition_grade} size="md" />
              {product.is_demo && <DemoBadge />}
              <span className="text-xs font-mono font-bold text-forest-800 bg-sage-100 px-2.5 py-0.5 rounded border border-sage-200 uppercase">
                {product.brand}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 leading-tight">
              {product.title}
            </h1>

            <p className="text-xs font-mono text-charcoal-500">
              Diagnostic Intake Serial Number verified · NIST 800-88 cryptographic storage wipe confirmed.
            </p>
          </div>

          {/* Pricing Box */}
          <div className="bg-white border border-sage-200 rounded-xl p-5 shadow-xs space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-3xl font-bold text-forest-900">
                ₹{product.selling_price.toLocaleString("en-IN")}
              </span>
              {product.original_price && (
                <span className="font-mono text-base text-charcoal-400 line-through">
                  ₹{product.original_price.toLocaleString("en-IN")}
                </span>
              )}
              {discountPercent > 0 && (
                <span className="bg-signal text-charcoal-900 font-mono text-xs font-bold px-2 py-0.5 rounded">
                  Save {discountPercent}% (₹{savingsAmount.toLocaleString("en-IN")})
                </span>
              )}
            </div>
            <p className="text-[11px] text-charcoal-500 font-mono">
              Inclusive of all taxes, invoice, GST compliance, and certified packaging.
            </p>
          </div>

          {/* Stock & Quantity */}
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-2 bg-white border border-sage-200 rounded-lg p-1.5 shadow-xs">
              <span className="text-charcoal-500 font-mono pl-2">Qty:</span>
              <select
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="bg-transparent font-mono font-bold text-charcoal-900 pr-2 py-1 focus:outline-hidden"
              >
                {[1, 2, 3, 4, 5].map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5 text-forest-800 font-medium">
              <CheckCircle2 className="w-4 h-4 text-forest-700" />
              <span>In Stock — {product.inventory_count || 2} units certified & ready to ship</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <Button
              size="lg"
              variant="primary"
              onClick={handleBuyNow}
              className="w-full sm:w-auto flex-1 font-display"
              rightIcon={<ShoppingCart className="w-4 h-4" />}
            >
              Buy Now with Fast Delivery
            </Button>
            <Button
              size="lg"
              variant={isAdded ? "outline" : "secondary"}
              onClick={handleAddToCart}
              className="w-full sm:w-auto px-6"
              leftIcon={isAdded ? <Check className="w-4 h-4 text-forest-700" /> : undefined}
            >
              {isAdded ? "Added to Cart" : "Add to Cart"}
            </Button>
          </div>

          {/* Refurbishment History & Transparency Box (Section 5.2 & 7.3) */}
          <div className="bg-forest-50/70 border border-forest-200 rounded-xl p-5 shadow-xs space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-forest-900 text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-signal" />
                Refurbishment History & Repair Disclosure
              </span>
              <span className="text-[10px] font-mono uppercase bg-white px-2 py-0.5 rounded border border-forest-200 font-bold text-forest-800">
                100% Transparent
              </span>
            </div>

            <p className="text-charcoal-700 leading-relaxed">
              {product.refurbishment_history ||
                "Intake bench testing identified minor component wear. Rebuilt with brand-new OEM thermal interface and passed continuous 12-hour stress test with zero throttling. Cryptographically sanitized and genuine OS re-installed."}
            </p>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-forest-200/60 font-mono text-[11px] text-forest-800">
              <div>✓ 12-Hour Continuous Memory Test</div>
              <div>✓ Thermal Benchmark Verified</div>
              <div>✓ OEM Genuine Component Rework</div>
              <div>✓ Cryptographic Drive Sanitization</div>
            </div>
          </div>

          {/* Full Technical Specifications */}
          {product.specs && (
            <div className="bg-white border border-sage-200 rounded-xl p-5 shadow-xs space-y-3 text-xs">
              <h3 className="font-display font-bold text-sm text-charcoal-900">
                Technical Specifications
              </h3>
              <div className="divide-y divide-sage-100">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="py-2 flex items-center justify-between">
                    <span className="text-charcoal-500 font-medium">{key}</span>
                    <span className="font-semibold text-charcoal-900 font-mono text-right">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Refurbished Hardware */}
      {related.length > 0 && (
        <div className="pt-8 border-t border-sage-200 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-xl text-charcoal-900">
                Related Certified Hardware
              </h3>
              <p className="text-xs text-charcoal-600 mt-0.5">
                Other bench-tested devices with comparable performance and full warranty coverage.
              </p>
            </div>
            <Link href="/store">
              <Button variant="outline" size="sm">
                View All
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((relProduct) => (
              <ProductCard key={relProduct.id} product={relProduct} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

