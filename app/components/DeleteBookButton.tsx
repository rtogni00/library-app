"use client";

import { deleteBook } from "@/app/actions";
import { useTransition } from "react";

interface Props {
  bookId: string;
}

export function DeleteBookButton({ bookId }: Props) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm("Delete this book?")) {
      startTransition(async () => {
        await deleteBook(bookId);
      });
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="h-[30px] px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50 flex items-center"
    >
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}
