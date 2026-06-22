import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      customerName: true,
      customerEmail: true,
      customerPhone: true,
      total: true,
      createdAt: true,
      shippingCity: true,
      shippingCountry: true,
    },
  });

  const customerMap = new Map<
    string,
    {
      name: string;
      email: string;
      phone: string | null;
      orderCount: number;
      totalSpent: number;
      lastOrder: Date;
      city: string;
      country: string;
    }
  >();

  for (const order of orders) {
    const existing = customerMap.get(order.customerEmail);
    if (existing) {
      existing.orderCount += 1;
      existing.totalSpent += order.total;
      if (order.createdAt > existing.lastOrder) {
        existing.lastOrder = order.createdAt;
        existing.name = order.customerName;
        existing.phone = order.customerPhone;
        existing.city = order.shippingCity;
        existing.country = order.shippingCountry;
      }
    } else {
      customerMap.set(order.customerEmail, {
        name: order.customerName,
        email: order.customerEmail,
        phone: order.customerPhone,
        orderCount: 1,
        totalSpent: order.total,
        lastOrder: order.createdAt,
        city: order.shippingCity,
        country: order.shippingCountry,
      });
    }
  }

  const customers = Array.from(customerMap.values()).sort(
    (a, b) => b.lastOrder.getTime() - a.lastOrder.getTime()
  );

  return NextResponse.json(customers);
}
