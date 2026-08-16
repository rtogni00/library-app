import { db } from "@/lib/firebase-admin";
import { Book } from "./types";
import { addBook } from "./actions";
import { UpdateStatusButton } from "./components/UpdateStatusButton";
import { DeleteBookButton } from "./components/DeleteBookButton";
import { RatingStars } from "./components/RatingStars";

async function getBooks(statusFilter?: string): Promise<Book[]> {
  let query: FirebaseFirestore.Query = db.collection("books");

  if (statusFilter && statusFilter !== "All") {
    query = query.where("status", "==", statusFilter);
  }

  // console.log("Filtering by:", statusFilter);

  const snapshot = await query.get();
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Book[];
}

interface Props {
  searchParams: Promise<{ status?: string }>;
}

export default async function Home({ searchParams }: Props) {
  const params = await searchParams;
  const statusFilter = params?.status || "All";
  const books = await getBooks(statusFilter);

  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">My Library</h1>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6">
        {["All", "WantToRead", "Reading", "Finished"].map((status) => (
          <a
            key={status}
            href={`/?status=${status}`}
            className={`px-4 py-2 rounded border ${
              statusFilter === status
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
            }`}
          >
            {status}
          </a>
        ))}
      </div>

      {/* Add Book Form */}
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

      {/* Book List */}
      {books.length === 0 ? (
        <p className="text-gray-500">No books in {statusFilter}.</p>
      ) : (
        <ul className="space-y-4">
          {books.map((book) => (
            <li key={book.id} className="border p-4 rounded-lg">
              <h2 className="text-xl font-semibold">{book.title}</h2>
              <p className="text-gray-600">by {book.author}</p>
              <p className="text-sm text-gray-500">Status: {book.status}</p>
              <RatingStars bookId={book.id} currentRating={book.rating} />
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
