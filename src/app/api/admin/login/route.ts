import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { loginAdmin, createSession } from "@/lib/auth";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  const session = await loginAdmin(email, password);
  if (!session) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = await createSession(session);
  const cookieStore = await cookies();
  cookieStore.set("admin_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return NextResponse.json({ success: true, name: session.name });
}
