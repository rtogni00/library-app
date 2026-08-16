import { db } from "@/lib/firebase-admin";
import { Book } from "./types";
import { addBook } from "./actions"; // Import server action
import { UpdateStatusButton } from "./components/UpdateStatusButton";
import { DeleteBookButton } from "./components/DeleteBookButton";

async function getBooks(): Promise<Book[]> {
  const snapshot = await db.collection("books").get();
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Book[];
}

export default async function Home() {
  const books = await getBooks();

  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">My Library</h1>

      {/* 
          Instead of onSubmit or fetch(), I assign the server function directly 
          to action. When submitted, Next.js sends the form data to the server and
          runs addBook() there.
      */}
      <form action={addBook} className="mb-8 p-4 border rounded-lg">
        <div className="flex gap-4">
          <input
            name="title"
            placeholder="Book title"
            className="flex-1 p-2 border rounded"
            required
          />
          <input
            name="author"
            placeholder="Author"
            className="flex-1 p-2 border rounded"
            required
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Add Book
          </button>
        </div>
      </form>

      {books.length === 0 ? (
        <p className="text-gray-500">No books yet. Add one below.</p>
      ) : (
        <ul className="space-y-4">
          {books.map((book) => (
            <li key={book.id} className="border p-4 rounded-lg">
              <h2 className="text-xl font-semibold">{book.title}</h2>
              <p className="text-gray-600">by {book.author}</p>
              <p className="text-sm text-gray-500">Status: {book.status}</p>
              {book.rating && (
                <p className="text-sm">Rating: {book.rating}⭐</p>
              )}
              <div className="flex items-center gap-2 mt-2">
                <UpdateStatusButton
                  bookId={book.id}
                  currentStatus={book.status}
                />
                <DeleteBookButton bookId={book.id} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
