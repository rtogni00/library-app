"use client"; // Tell Next.js the component must run in the browser

import { updateStatus } from "@/app/actions"; // Import server action which will run on server when called
import { useTransition } from "react";

interface Props {
  bookId: string;
  currentStatus: "WantToRead" | "Reading" | "Finished";
}

export function UpdateStatusButton({ bookId, currentStatus }: Props) {
  const [isPending, startTransition] = useTransition();

  // Take new status and wrap server action call in startTransition
  const handleStatusChange = (
    newStatus: "WantToRead" | "Reading" | "Finished",
  ) => {
    startTransition(async () => {
      await updateStatus(bookId, newStatus);
    });
  };

  const statuses: ("WantToRead" | "Reading" | "Finished")[] = [
    "WantToRead",
    "Reading",
    "Finished",
  ];

  return (
    <div className="flex gap-2 ">
      {statuses.map((status) => (
        <button
          key={status}
          onClick={() => handleStatusChange(status)}
          disabled={isPending || status === currentStatus}
          className={`h-[30px] px-3 py-1 text-sm rounded transition-colors flex items-center ${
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
