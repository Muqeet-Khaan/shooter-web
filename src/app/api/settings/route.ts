import { NextResponse } from "next/server";
import { getSessionPayload } from "@/lib/auth";
import { mutateDb, readDb } from "@/lib/store";

export async function GET() {
  const db = await readDb();
  return NextResponse.json({ settings: db.settings });
}

export async function PATCH(request: Request) {
  const session = await getSessionPayload();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const patch = await request.json();
  const updated = await mutateDb((db) => {
    db.settings = {
      ...db.settings,
      ...patch,
      paymentAccounts: {
        ...db.settings.paymentAccounts,
        ...(patch.paymentAccounts || {}),
      },
      socialLinks: {
        ...db.settings.socialLinks,
        ...(patch.socialLinks || {}),
      },
    };
    return db.settings;
  });

  return NextResponse.json({ settings: updated });
}
