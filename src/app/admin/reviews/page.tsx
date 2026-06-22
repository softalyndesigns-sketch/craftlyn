"use client";

import { useEffect, useState } from "react";
import { AdminHeader } from "@/components/admin/header";
import { AdminTopBar } from "@/components/admin/sidebar";
import { Button } from "@/components/ui/button";
import { Star, Check, X, Trash2 } from "lucide-react";
import Link from "next/link";

interface Review {
  id: string;
  customerName: string;
  rating: number;
  title: string | null;
  comment: string;
  approved: boolean;
  createdAt: string;
  product: { name: string; slug: string };
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    fetch("/api/admin/reviews")
      .then((r) => r.json())
      .then(setReviews);
  }, []);

  async function toggleApproval(id: string, approved: boolean) {
    await fetch("/api/admin/reviews", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, approved }),
    });
    setReviews(reviews.map((r) => (r.id === id ? { ...r, approved } : r)));
  }

  async function deleteReview(id: string) {
    if (!confirm("Delete this review?")) return;
    await fetch("/api/admin/reviews", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setReviews(reviews.filter((r) => r.id !== id));
  }

  return (
    <div>
      <AdminTopBar title="Reviews" />
      <AdminHeader title="Reviews" description="Approve or manage customer reviews" />

      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="rounded-xl border border-border bg-card p-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-medium">{review.customerName}</p>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating ? "fill-accent text-accent" : "text-border"
                        }`}
                      />
                    ))}
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      review.approved
                        ? "bg-success/10 text-success"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    {review.approved ? "Approved" : "Pending"}
                  </span>
                </div>
                <Link
                  href={`/products/${review.product.slug}`}
                  className="text-sm text-primary hover:underline"
                >
                  {review.product.name}
                </Link>
                {review.title && <p className="mt-2 font-medium">{review.title}</p>}
                <p className="mt-1 text-sm text-muted">{review.comment}</p>
                <p className="mt-2 text-xs text-muted">
                  {new Date(review.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-2">
                {!review.approved && (
                  <Button size="sm" onClick={() => toggleApproval(review.id, true)}>
                    <Check className="h-4 w-4" /> Approve
                  </Button>
                )}
                {review.approved && (
                  <Button variant="outline" size="sm" onClick={() => toggleApproval(review.id, false)}>
                    <X className="h-4 w-4" /> Unapprove
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={() => deleteReview(review.id)}>
                  <Trash2 className="h-4 w-4 text-danger" />
                </Button>
              </div>
            </div>
          </div>
        ))}
        {reviews.length === 0 && <p className="text-muted">No reviews yet.</p>}
      </div>
    </div>
  );
}
