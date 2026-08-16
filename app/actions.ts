"use server"; // Directives that tell Next.js that this file contains functions
// that run on the server only

import { db } from "@/lib/firebase-admin";
import { revalidatePath } from "next/cache";

export async function addBook(formData: FormData) {
  // This function will run on the server once the form is submitted

  const title = formData.get("title") as string;
  const author = formData.get("author") as string;

  if (!title || !author) {
    throw new Error("Title and author are required");
  }

  await db.collection("books").add({
    title,
    author,
    status: "WantToRead",
    rating: null,
    dateAdded: new Date().toISOString(),
  });

  revalidatePath("/"); // Tells Next.js the homepage data is stale, re-fetch it
}

export async function updateStatus(
  bookId: string,
  newStatus: "WantToRead" | "Reading" | "Finished",
) {
  await db.collection("books").doc(bookId).update({
    status: newStatus,
  });
  revalidatePath("/");
}

export async function deleteBook(bookId: string) {
  await db.collection("books").doc(bookId).delete();
  revalidatePath("/");
}

export async function updateRating(bookId: string, rating: number | null) {
  await db.collection("books").doc(bookId).update({ rating });
  revalidatePath("/");
}
