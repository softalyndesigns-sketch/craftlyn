import { prisma } from "@/lib/db";

export async function getAdminBadges() {
  const [pendingReviews, newQuotes, pendingOrders] = await Promise.all([
    prisma.review.count({ where: { approved: false } }),
    prisma.quoteRequest.count({ where: { status: "new" } }),
    prisma.order.count({ where: { status: "PENDING" } }),
  ]);

  return { pendingReviews, newQuotes, pendingOrders };
}

export async function getDashboardStats() {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfWeek = new Date(startOfToday);
  startOfWeek.setDate(startOfWeek.getDate() - 6);

  const [
    productCount,
    activeProducts,
    orderCount,
    customerCount,
    pendingReviews,
    newQuotes,
    pendingOrders,
    revenueAll,
    revenueToday,
    ordersToday,
    recentOrders,
    recentReviews,
    recentQuotes,
    ordersLast7Days,
    lowStockVariants,
    topProducts,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { active: true } }),
    prisma.order.count(),
    prisma.order.groupBy({ by: ["customerEmail"], _count: true }),
    prisma.review.count({ where: { approved: false } }),
    prisma.quoteRequest.count({ where: { status: "new" } }),
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.order.aggregate({ _sum: { total: true } }),
    prisma.order.aggregate({
      where: { createdAt: { gte: startOfToday } },
      _sum: { total: true },
    }),
    prisma.order.count({ where: { createdAt: { gte: startOfToday } } }),
    prisma.order.findMany({
      take: 8,
      orderBy: { createdAt: "desc" },
      include: { items: true },
    }),
    prisma.review.findMany({
      where: { approved: false },
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { product: { select: { name: true } } },
    }),
    prisma.quoteRequest.findMany({
      where: { status: "new" },
      take: 5,
      orderBy: { createdAt: "desc" },
    }),
    prisma.order.findMany({
      where: { createdAt: { gte: startOfWeek } },
      select: { total: true, createdAt: true },
    }),
    prisma.productVariant.findMany({
      where: { AND: [{ stock: { not: null } }, { stock: { lte: 10 } }] },
      take: 5,
      include: { product: { select: { name: true, slug: true } } },
    }),
    prisma.orderItem.groupBy({
      by: ["productName"],
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: 5,
    }),
  ]);

  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const salesByDay = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(startOfWeek);
    d.setDate(d.getDate() + i);
    const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const dayEnd = new Date(dayStart);
    dayEnd.setDate(dayEnd.getDate() + 1);
    const total = ordersLast7Days
      .filter((o) => o.createdAt >= dayStart && o.createdAt < dayEnd)
      .reduce((s, o) => s + o.total, 0);
    return {
      label: dayLabels[d.getDay()],
      value: total,
    };
  });

  return {
    productCount,
    activeProducts,
    orderCount,
    customerCount: customerCount.length,
    pendingReviews,
    newQuotes,
    pendingOrders,
    totalRevenue: revenueAll._sum.total || 0,
    todayRevenue: revenueToday._sum.total || 0,
    ordersToday,
    recentOrders,
    recentReviews,
    recentQuotes,
    salesByDay,
    lowStockVariants,
    topProducts,
  };
}

export async function getAnalyticsStats() {
  const stats = await getDashboardStats();
  const ordersByStatus = await prisma.order.groupBy({
    by: ["status"],
    _count: true,
  });
  const quotesByStatus = await prisma.quoteRequest.groupBy({
    by: ["status"],
    _count: true,
  });
  const categoryBreakdown = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { sortOrder: "asc" },
  });

  return { ...stats, ordersByStatus, quotesByStatus, categoryBreakdown };
}
