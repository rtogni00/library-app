"use server"; // Directives that tell Next.js that this file contains functions
// that run on the server only

import { db } from "@/lib/firebase-admin";
import { revalidatePath } from "next/cache";
import { getAuth } from "firebase-admin/auth";
import { cookies } from "next/headers";

async function getUserId() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;
  if (!sessionCookie) throw new Error("Unauthorized");
  const decoded = await getAuth().verifySessionCookie(sessionCookie);
  return decoded.uid;
}

export async function addBook(formData: FormData) {
  // receives form data from the browser (automatically packaged by Next.js)
  const userId = await getUserId();
  const title = formData.get("title") as string;
  const author = formData.get("author") as string;

  if (!title || !author) throw new Error("Title and author required");

  await db.collection("books").add({
    title,
    author,
    status: "WantToRead",
    rating: null,
    dateAdded: new Date().toISOString(),
    userId,
  });

  revalidatePath("/");
}

export async function updateStatus(
  bookId: string,
  newStatus: "WantToRead" | "Reading" | "Finished",
) {
  const userId = await getUserId();

  // Verify ownership before updating
  const doc = await db.collection("books").doc(bookId).get();
  if (!doc.exists || doc.data()?.userId !== userId) {
    throw new Error("Unauthorized");
  }

  await db.collection("books").doc(bookId).update({ status: newStatus });
  revalidatePath("/"); // Invalidate homepage cache to show updated status
}

export async function deleteBook(bookId: string) {
  const userId = await getUserId();

  const doc = await db.collection("books").doc(bookId).get();
  if (!doc.exists || doc.data()?.userId !== userId) {
    throw new Error("Unauthorized");
  }

  await db.collection("books").doc(bookId).delete();
  revalidatePath("/");
}

export async function updateRating(bookId: string, rating: number | null) {
  const userId = await getUserId();

  const doc = await db.collection("books").doc(bookId).get();
  if (!doc.exists || doc.data()?.userId !== userId) {
    throw new Error("Unauthorized");
  }

  await db.collection("books").doc(bookId).update({ rating });
  revalidatePath("/");
}
