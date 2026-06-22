"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";

function cleanDescription(text: string): string {
  return text.split(/\n\n---\n/)[0].trim();
}

export function ProductDescription({
  description,
  productName,
  maxHeight,
}: {
  description: string;
  productName: string;
  maxHeight?: number;
}) {
  const [open, setOpen] = useState(false);
  const text = cleanDescription(description);
  const isLong = text.length > 180 || text.split("\n").length > 5;

  const previewStyle =
    maxHeight && maxHeight > 0
      ? { maxHeight: `${Math.max(80, maxHeight)}px` }
      : undefined;

  const previewClass =
    maxHeight && maxHeight > 0
      ? "overflow-hidden"
      : isLong
        ? "max-h-40 sm:max-h-44 lg:max-h-52 overflow-hidden"
        : "";

  return (
    <>
      <div className="mt-4 min-h-0 flex-1">
        <p className="text-sm font-medium text-foreground">Description</p>
        <div className="relative mt-2">
          <div
            style={previewStyle}
            className={`text-sm leading-relaxed text-muted whitespace-pre-line ${previewClass}`}
          >
            {text}
          </div>
          {isLong && (
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-background via-background/80 to-transparent"
              aria-hidden
            />
          )}
        </div>
        {isLong && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setOpen(true)}
            className="mt-3"
          >
            Read more
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={productName}>
        <div className="space-y-4 text-sm leading-relaxed text-muted whitespace-pre-line">
          {text.split("\n\n").map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </Modal>
    </>
  );
}
