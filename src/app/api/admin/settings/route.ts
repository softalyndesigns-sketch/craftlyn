import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { z } from "zod";

const settingsSchema = z.object({
  storeName: z.string().min(1),
  storeEmail: z.string().email(),
  storePhone: z.string().optional(),
  storeAddress: z.string().optional(),
  currency: z.string().min(1),
  defaultMoq: z.number().min(1),
  shippingNote: z.string().optional(),
});

async function getOrCreateSettings() {
  let settings = await prisma.storeSettings.findUnique({ where: { id: "default" } });
  if (!settings) {
    settings = await prisma.storeSettings.create({ data: { id: "default" } });
  }
  return settings;
}

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const settings = await getOrCreateSettings();
  return NextResponse.json(settings);
}

export async function PUT(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const parsed = settingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }

  const settings = await prisma.storeSettings.upsert({
    where: { id: "default" },
    create: { id: "default", ...parsed.data },
    update: parsed.data,
  });

  return NextResponse.json(settings);
}
