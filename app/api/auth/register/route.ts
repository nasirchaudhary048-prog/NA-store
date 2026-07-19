import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { hashPassword } from "@/lib/auth";
import { signSession, SESSION_COOKIE } from "@/lib/session";

const RegisterSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = RegisterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const { name, email, password } = parsed.data;

    await connectDB();

    const existing = await User.findOne({ email });
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);
    const user = await User.create({ name, email, passwordHash, role: "customer" });

    const token = await signSession({ userId: user._id.toString(), email: user.email, role: user.role });
    const res = NextResponse.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (err) {
    // Common cause in this demo: MONGODB_URI not configured yet.
    return NextResponse.json(
      { error: "Registration failed. Is MONGODB_URI set in your .env.local?", detail: (err as Error).message },
      { status: 500 }
    );
  }
}
