import { RefurbishedProduct } from "@/types/database";

export interface CartItem {
  product: RefurbishedProduct;
  quantity: number;
}

const CART_STORAGE_KEY = "reloop_cart_items";

export function getCartItems(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCartItems(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event("reloop_cart_updated"));
  } catch (err) {
    console.error("Failed to save cart to localStorage", err);
  }
}

export function addToCart(product: RefurbishedProduct, quantity: number = 1): CartItem[] {
  const current = getCartItems();
  const existingIdx = current.findIndex((item) => item.product.id === product.id);

  if (existingIdx >= 0) {
    current[existingIdx].quantity += quantity;
  } else {
    current.push({ product, quantity });
  }

  saveCartItems(current);
  return current;
}

export function updateCartQuantity(productId: string, quantity: number): CartItem[] {
  let current = getCartItems();
  if (quantity <= 0) {
    current = current.filter((item) => item.product.id !== productId);
  } else {
    const item = current.find((i) => i.product.id === productId);
    if (item) {
      item.quantity = quantity;
    }
  }
  saveCartItems(current);
  return current;
}

export function removeFromCart(productId: string): CartItem[] {
  const current = getCartItems().filter((item) => item.product.id !== productId);
  saveCartItems(current);
  return current;
}

export function clearCart(): void {
  saveCartItems([]);
}

export function getCartTotals(): { subtotal: number; itemsCount: number; savings: number } {
  const items = getCartItems();
  const subtotal = items.reduce((acc, it) => acc + it.product.selling_price * it.quantity, 0);
  const itemsCount = items.reduce((acc, it) => acc + it.quantity, 0);
  const originalTotal = items.reduce(
    (acc, it) => acc + (it.product.original_price || it.product.selling_price) * it.quantity,
    0
  );
  const savings = Math.max(0, originalTotal - subtotal);

  return { subtotal, itemsCount, savings };
}

// Order placement model
export interface PlaceOrderInput {
  customerName: string;
  email: string;
  phone: string;
  shippingAddress: {
    street: string;
    suite?: string;
    city: string;
    state: string;
    postalCode: string;
  };
  paymentMethod: "upi" | "card" | "netbanking" | "cod";
  items: CartItem[];
  subtotal: number;
}

export interface PlacedOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  shippingAddress: {
    street: string;
    suite?: string;
    city: string;
    state: string;
    postalCode: string;
  };
  items: CartItem[];
  subtotal: number;
  paymentMethod: string;
  status: "paid" | "processing" | "shipped" | "delivered";
  paymentMode: "demo";
  placedAt: string;
  is_demo: boolean;
}

const ORDERS_STORAGE_KEY = "reloop_customer_orders";

export function getCustomerOrders(): PlacedOrder[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function placeOrder(input: PlaceOrderInput): PlacedOrder {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const orderNumber = `RL-ORD-2026-${randomSuffix}`;

  const order: PlacedOrder = {
    id: `ord-${Date.now()}`,
    orderNumber,
    customerName: input.customerName,
    email: input.email,
    phone: input.phone,
    shippingAddress: input.shippingAddress,
    items: input.items,
    subtotal: input.subtotal,
    paymentMethod: input.paymentMethod,
    status: "paid",
    paymentMode: "demo",
    placedAt: new Date().toISOString(),
    is_demo: true,
  };

  const existing = getCustomerOrders();
  existing.unshift(order);

  if (typeof window !== "undefined") {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(existing));
  }

  clearCart();
  return order;
}

