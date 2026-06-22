import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { parseCart, type CartItem } from "@/lib/cart";

const CART_COOKIE = "cart";

async function getCartCookie() {
  const cookieStore = await cookies();
  return parseCart(cookieStore.get(CART_COOKIE)?.value);
}

async function setCartCookie(items: CartItem[]) {
  const cookieStore = await cookies();
  cookieStore.set(CART_COOKIE, JSON.stringify({ items }), {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function GET() {
  const cart = await getCartCookie();
  return NextResponse.json(cart);
}

export async function POST(request: Request) {
  const item = (await request.json()) as CartItem;
  const cart = await getCartCookie();
  const existing = cart.items.findIndex(
    (i) => i.productId === item.productId && i.variantId === item.variantId
  );
  if (existing >= 0) {
    cart.items[existing].quantity += item.quantity;
  } else {
    cart.items.push(item);
  }
  await setCartCookie(cart.items);
  return NextResponse.json(cart);
}

export async function PATCH(request: Request) {
  const { index, quantity } = await request.json();
  const cart = await getCartCookie();
  if (cart.items[index]) {
    cart.items[index].quantity = quantity;
  }
  await setCartCookie(cart.items);
  return NextResponse.json(cart);
}

export async function DELETE(request: Request) {
  const { index } = await request.json();
  const cart = await getCartCookie();
  cart.items.splice(index, 1);
  await setCartCookie(cart.items);
  return NextResponse.json(cart);
}
