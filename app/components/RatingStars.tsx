"use client";

import { updateRating } from "@/app/actions";
import { useTransition } from "react";

interface Props {
  bookId: string;
  currentRating: number | null;
}

export function RatingStars({ bookId, currentRating }: Props) {
  const [isPending, startTransition] = useTransition();

  const handleRating = (rating: number) => {
    startTransition(async () => {
      await updateRating(bookId, rating);
    });
  };

  const handleClear = () => {
    startTransition(async () => {
      await updateRating(bookId, null);
    });
  };

  return (
    <div className="flex items-center gap-1 mt-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => handleRating(star)}
          disabled={isPending}
          className={`text-xl transition-colors ${
            star <= (currentRating || 0)
              ? "text-yellow-400"
              : "text-gray-300 hover:text-yellow-200"
          }`}
        >
          ★
        </button>
      ))}
      {currentRating && (
        <button
          onClick={handleClear}
          disabled={isPending}
          className="ml-2 text-xs text-gray-400 hover:text-gray-600"
        >
          Clear
        </button>
      )}
    </div>
  );
}
