"use client";

import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  size?: number;
  className?: string;
}

export default function StarRating({ rating, size = 16, className = "" }: StarRatingProps) {
  const rounded = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = index < rounded;
        return (
          <Star
            key={index}
            size={size}
            className={filled ? "fill-[#F5A623] text-[#F5A623]" : "fill-transparent text-[#CBD5E1]"}
          />
        );
      })}
    </span>
  );
}
