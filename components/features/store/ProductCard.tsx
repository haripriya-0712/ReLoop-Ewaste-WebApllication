"use client";

import React from "react";
import Link from "next/link";
import { ShoppingCart, ShieldCheck, Check, Sparkles } from "lucide-react";
import { Button, RatingGrade, DemoBadge } from "@/components/ui";
import { RefurbishedProduct } from "@/types/database";
import { addToCart } from "@/lib/services/cart";
import { useToast } from "@/components/ui";

export interface ProductCardProps {
  product: RefurbishedProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const toast = useToast();
  const [isAdded, setIsAdded] = React.useState(false);

  const discountPercent = product.original_price
    ? Math.round(((product.original_price - product.selling_price) / product.original_price) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    toast.success(
      "Added to Cart",
      `${product.brand} ${product.model} added to your shopping cart.`
    );
    setTimeout(() => setIsAdded(false), 2000);
  };

  const imageSrc =
    product.images && product.images.length > 0
      ? product.images[0]
      : "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80";

  return (
    <div className="group bg-white border border-sage-200 rounded-xl overflow-hidden shadow-xs hover:border-forest-600/40 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
      <Link href={`/store/${product.slug}`} className="block">
        {/* Product Image Stage */}
        <div className="relative aspect-[4/3] bg-sage-50/50 p-6 flex items-center justify-center overflow-hidden border-b border-sage-100">
          <img
            src={imageSrc}
            alt={product.title}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          />

          {/* Top Floating Badges */}
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <RatingGrade grade={product.condition_grade} size="sm" />
            {product.is_demo && <DemoBadge />}
          </div>

          {/* Warranty Chip */}
          <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded text-[10px] font-mono font-bold text-forest-800 border border-sage-200 shadow-xs flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-forest-700" />
            <span>{product.warranty_months}M Warranty</span>
          </div>

          {/* Savings Pill */}
          {discountPercent > 0 && (
            <div className="absolute top-3 right-3 bg-signal text-charcoal-900 font-mono text-[10px] font-bold px-2 py-0.5 rounded shadow-xs">
              {discountPercent}% OFF
            </div>
          )}
        </div>

        {/* Content Container */}
        <div className="p-5 space-y-3">
          {/* Brand & Category */}
          <div className="flex items-center justify-between text-[11px] font-mono text-charcoal-400">
            <span className="uppercase tracking-wider font-semibold text-forest-800">
              {product.brand}
            </span>
            <span>Tested & Certified</span>
          </div>

          {/* Title */}
          <h3 className="font-display font-bold text-base text-charcoal-900 group-hover:text-forest-700 transition-colors line-clamp-2 leading-snug">
            {product.title}
          </h3>

          {/* Specs Snippet */}
          {product.specs && (
            <div className="space-y-1 text-xs text-charcoal-600 line-clamp-2 pt-1">
              <p className="truncate text-[11px]">
                {Object.entries(product.specs)
                  .slice(0, 3)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(" · ")}
              </p>
            </div>
          )}
        </div>
      </Link>

      {/* Pricing & Add to Cart Action Footer */}
      <div className="px-5 pb-5 pt-2 border-t border-sage-100 flex items-center justify-between gap-3">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-lg sm:text-xl font-bold text-forest-900">
              ₹{product.selling_price.toLocaleString("en-IN")}
            </span>
            {product.original_price && (
              <span className="font-mono text-xs text-charcoal-400 line-through">
                ₹{product.original_price.toLocaleString("en-IN")}
              </span>
            )}
          </div>
          <span className="text-[10px] text-charcoal-500 font-mono block">
            Incl. all taxes & free shipping
          </span>
        </div>

        <Button
          size="sm"
          variant={isAdded ? "outline" : "primary"}
          onClick={handleAddToCart}
          className="text-xs h-9 px-3 shrink-0"
          leftIcon={isAdded ? <Check className="w-3.5 h-3.5 text-forest-700" /> : <ShoppingCart className="w-3.5 h-3.5" />}
        >
          {isAdded ? "Added" : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
}

