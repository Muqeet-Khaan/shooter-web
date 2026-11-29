import { NextResponse } from "next/server";
import { z } from "zod";
import { generateId, mutateDb } from "@/lib/store";

const SubscribeSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = SubscribeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid email" },
      { status: 400 }
    );
  }

  const email = parsed.data.email.trim().toLowerCase();
  const status = await mutateDb((db) => {
    if (db.newsletter.some((n) => n.email === email)) {
      return "exists";
    }
    db.newsletter.push({
      id: generateId("sub"),
      email,
      createdAt: new Date().toISOString(),
    });
    return "created";
  });

  return NextResponse.json({
    message:
      status === "exists"
        ? "You are already subscribed to FitFuel Pakistan updates."
        : "Welcome to FitFuel Pakistan! You are now subscribed.",
  });
}
