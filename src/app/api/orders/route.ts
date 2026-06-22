import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { generateOrderNumber } from "@/lib/utils";
import { cookies } from "next/headers";
import type { CartItem } from "@/lib/cart";

export async function POST(request: Request) {
  const body = await request.json();
  const {
    customerName,
    customerEmail,
    customerPhone,
    shippingAddress,
    shippingCity,
    shippingState,
    shippingZip,
    shippingCountry,
    notes,
    items,
    subtotal,
    shippingCost,
    total,
  } = body as {
    customerName: string;
    customerEmail: string;
    customerPhone?: string;
    shippingAddress: string;
    shippingCity: string;
    shippingState?: string;
    shippingZip: string;
    shippingCountry: string;
    notes?: string;
    items: CartItem[];
    subtotal: number;
    shippingCost: number;
    total: number;
  };

  if (!items?.length) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const order = await prisma.order.create({
    data: {
      orderNumber: generateOrderNumber(),
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      shippingCity,
      shippingState,
      shippingZip,
      shippingCountry,
      notes,
      subtotal,
      shippingCost,
      total,
      items: {
        create: items.map((item) => ({
          productId: item.productId,
          variantId: item.variantId || null,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalPrice: item.unitPrice * item.quantity,
          productName: item.productName,
          variantName: item.variantName,
        })),
      },
    },
  });

  const cookieStore = await cookies();
  cookieStore.set("cart", JSON.stringify({ items: [] }), { path: "/" });

  return NextResponse.json({ orderNumber: order.orderNumber, id: order.id });
}
