import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const quoteSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  productType: z.string().min(1),
  quantity: z.number().optional().nullable(),
  message: z.string().optional(),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const quote = await prisma.quoteRequest.create({
    data: {
      ...parsed.data,
      phone: parsed.data.phone || null,
      message: parsed.data.message || null,
      quantity: parsed.data.quantity || null,
    },
  });

  return NextResponse.json(quote);
}
