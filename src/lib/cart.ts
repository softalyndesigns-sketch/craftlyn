export interface CartItem {
  productId: string;
  variantId?: string;
  quantity: number;
  productName: string;
  variantName?: string;
  unitPrice: number;
  image?: string;
  slug: string;
}

export interface Cart {
  items: CartItem[];
}

export function getCartTotal(cart: Cart): number {
  return cart.items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
}

export function getCartItemCount(cart: Cart): number {
  return cart.items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartLineCount(cart: Cart): number {
  return cart.items.length;
}

export function parseCart(json: string | null | undefined): Cart {
  if (!json) return { items: [] };
  try {
    const parsed = JSON.parse(json) as Cart;
    if (!parsed.items || !Array.isArray(parsed.items)) return { items: [] };
    return parsed;
  } catch {
    return { items: [] };
  }
}
