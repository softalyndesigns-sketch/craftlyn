"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Star } from "lucide-react";

interface Review {
  id: string;
  customerName: string;
  rating: number;
  title: string | null;
  comment: string;
  createdAt: string;
}

export function ReviewSection({
  productId,
  productName,
  reviews,
}: {
  productId: string;
  productName: string;
  reviews: Review[];
}) {
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = new FormData(e.currentTarget);
    await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId,
        customerName: form.get("customerName"),
        customerEmail: form.get("customerEmail"),
        rating,
        title: form.get("title"),
        comment: form.get("comment"),
      }),
    });
    setLoading(false);
    setSuccess(true);
    setShowForm(false);
  }

  return (
    <section className="mt-16 border-t border-border pt-12">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold">
          Customer Reviews ({reviews.length})
        </h2>
        <Button variant="outline" size="sm" onClick={() => setShowForm(!showForm)}>
          Write a Review
        </Button>
      </div>

      {success && (
        <p className="mt-4 rounded-lg bg-success/10 p-4 text-sm text-success">
          Thank you! Your review has been submitted and will appear after approval.
        </p>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-6 rounded-xl border border-border bg-card p-6 space-y-4">
          <p className="text-sm text-muted">Reviewing: {productName}</p>
          <div>
            <p className="text-sm font-medium">Rating</p>
            <div className="mt-1 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setRating(i + 1)}
                  className="cursor-pointer"
                  aria-label={`Rate ${i + 1} stars`}
                >
                  <Star
                    className={`h-6 w-6 ${
                      i < rating ? "fill-accent text-accent" : "text-border"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <Input label="Your Name *" name="customerName" required />
          <Input label="Email" name="customerEmail" type="email" />
          <Input label="Review Title" name="title" />
          <Textarea label="Your Review *" name="comment" required />
          <Button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Review"}
          </Button>
        </form>
      )}

      <div className="mt-8 space-y-6">
        {reviews.length === 0 ? (
          <p className="text-muted">No reviews yet. Be the first to review!</p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between">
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
              </div>
              {review.title && (
                <p className="mt-2 font-medium">{review.title}</p>
              )}
              <p className="mt-2 text-sm text-muted">{review.comment}</p>
              <p className="mt-2 text-xs text-muted">
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
