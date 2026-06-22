import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { z } from "zod";

const reviewSchema = z.object({
  productId: z.string(),
  customerName: z.string().min(1),
  customerEmail: z.string().email().optional().or(z.literal("")),
  rating: z.number().min(1).max(5),
  title: z.string().optional(),
  comment: z.string().min(1),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const review = await prisma.review.create({
    data: {
      ...parsed.data,
      customerEmail: parsed.data.customerEmail || null,
      title: parsed.data.title || null,
      approved: false,
    },
  });

  return NextResponse.json(review);
}
