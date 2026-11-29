import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createSessionToken,
  hashPassword,
  sanitizeUser,
  setSessionCookie,
} from "@/lib/auth";
import { generateId, mutateDb } from "@/lib/store";
import { UserProfile } from "@/types";

const RegisterSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(7, "Phone number is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = RegisterSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid registration details." },
        { status: 400 }
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);

    const created = await mutateDb((db) => {
      const exists = db.users.some(
        (u) => u.email.toLowerCase() === parsed.data.email.toLowerCase()
      );
      if (exists) {
        return null;
      }
      const user: UserProfile = {
        id: generateId("user"),
        email: parsed.data.email.toLowerCase(),
        fullName: parsed.data.fullName.trim(),
        phone: parsed.data.phone.trim(),
        role: "customer",
        passwordHash,
        wishlistProductIds: [],
        createdAt: new Date().toISOString(),
      };
      db.users.push(user);
      return user;
    });

    if (!created) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const token = await createSessionToken(created);
    await setSessionCookie(token);

    return NextResponse.json({ user: sanitizeUser(created) }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to create account." },
      { status: 500 }
    );
  }
}
