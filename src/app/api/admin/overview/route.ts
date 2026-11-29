import { NextResponse } from "next/server";
import { getSessionPayload, sanitizeUser } from "@/lib/auth";
import { readDb } from "@/lib/store";

export async function GET() {
  const session = await getSessionPayload();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const db = await readDb();
  const validOrders = db.orders.filter((o) => o.status !== "Cancelled");
  const totalSalesPkr = validOrders.reduce((sum, o) => sum + o.totalPkr, 0);
  const pendingOrdersCount = db.orders.filter(
    (o) => !["Delivered", "Cancelled"].includes(o.status)
  ).length;
  const lowStockProducts = db.products.filter(
    (p) => p.stock <= db.settings.lowStockThreshold
  );
  const customers = db.users
    .filter((u) => u.role === "customer")
    .map(sanitizeUser);

  const revenueByCityMap = new Map<string, number>();
  for (const order of validOrders) {
    revenueByCityMap.set(
      order.city,
      (revenueByCityMap.get(order.city) || 0) + order.totalPkr
    );
  }
  const revenueByCity = Array.from(revenueByCityMap.entries()).map(
    ([city, totalPkr]) => ({ city, totalPkr })
  );

  const ordersByStatusMap = new Map<string, number>();
  for (const order of db.orders) {
    ordersByStatusMap.set(
      order.status,
      (ordersByStatusMap.get(order.status) || 0) + 1
    );
  }
  const ordersByStatus = Array.from(ordersByStatusMap.entries()).map(
    ([status, count]) => ({ status, count })
  );

  return NextResponse.json({
    kpis: {
      totalSalesPkr,
      totalOrders: db.orders.length,
      totalCustomers: customers.length,
      totalProducts: db.products.length,
      pendingOrders: pendingOrdersCount,
      lowStockCount: lowStockProducts.length,
    },
    lowStockProducts,
    customers,
    ordersByStatus,
    revenueByCity,
    newsletterCount: db.newsletter.length,
  });
}
