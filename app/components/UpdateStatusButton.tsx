"use client";

import { updateStatus } from "@/app/actions";
import { useTransition } from "react";

interface Props {
  bookId: string;
  currentStatus: "WantToRead" | "Reading" | "Finished";
}

export function UpdateStatusButton({ bookId, currentStatus }: Props) {
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (
    newStatus: "WantToRead" | "Reading" | "Finished",
  ) => {
    startTransition(async () => {
      await updateStatus(bookId, newStatus);
    });
  };

  // Create array to use .map() to dynamically generate the three buttons
  // Type annotation written explicitly for clarity
  const statuses: ("WantToRead" | "Reading" | "Finished")[] = [
    "WantToRead",
    "Reading",
    "Finished",
  ];

  return (
    <div className="flex flex-wrap gap-1 mt-1">
      {statuses.map((status) => (
        <button
          key={status}
          onClick={() => handleStatusChange(status)}
          disabled={isPending || status === currentStatus}
          className={`px-2 py-1 text-xs rounded transition-colors ${
            status === currentStatus
              ? "bg-gray-300 text-gray-600 cursor-not-allowed"
              : "bg-blue-500 text-white hover:bg-blue-600"
          }`}
        >
          {status === currentStatus ? `✓ ${status}` : status}
        </button>
      ))}
    </div>
  );
}
