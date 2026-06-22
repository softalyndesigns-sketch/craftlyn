import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

interface PageProps {
  searchParams: Promise<{ order?: string }>;
}

export default async function OrderConfirmationPage({ searchParams }: PageProps) {
  const { order } = await searchParams;

  return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <CheckCircle className="mx-auto h-16 w-16 text-success" />
        <h1 className="mt-6 font-display text-3xl font-bold">Order Confirmed!</h1>
        {order && (
          <p className="mt-2 text-muted">
            Order number: <span className="font-mono font-medium text-foreground">{order}</span>
          </p>
        )}
        <p className="mt-4 text-muted">
          Thank you for your order. We&apos;ll send you a confirmation email with your
          free digital proof within 24 hours.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/products">
            <Button variant="outline">Continue Shopping</Button>
          </Link>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
  );
}
