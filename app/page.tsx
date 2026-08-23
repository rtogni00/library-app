import { db } from "@/lib/firebase-admin";
import { Book } from "./types";
import { addBook } from "./actions";
import { UpdateStatusButton } from "./components/UpdateStatusButton";
import { DeleteBookButton } from "./components/DeleteBookButton";
import { RatingStars } from "./components/RatingStars";
import { requireAuth } from "@/lib/auth";
import { LogoutButton } from "./components/LogoutButton";

export const dynamic = "force-dynamic";

async function getBooks(
  userId: string,
  statusFilter?: string,
  searchQuery?: string,
): Promise<Book[]> {
  let query: FirebaseFirestore.Query = db
    .collection("books")
    .where("userId", "==", userId);

  if (statusFilter && statusFilter !== "All") {
    query = query.where("status", "==", statusFilter);
  }

  const snapshot = await query.get();
  let books = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Book[];

  if (searchQuery) {
    const lowerQuery = searchQuery.toLowerCase();
    books = books.filter(
      (book) =>
        book.title.toLowerCase().includes(lowerQuery) ||
        book.author.toLowerCase().includes(lowerQuery),
    );
  }

  return books;
}

interface Props {
  searchParams: Promise<{ status?: string; search?: string }>;
}

export default async function Home({ searchParams }: Props) {
  const userId = await requireAuth();
  const params = await searchParams;
  const statusFilter = params?.status || "All";
  const searchQuery = params?.search || "";
  const books = await getBooks(userId, statusFilter, searchQuery);

  return (
    <main className="max-w-7xl mx-auto p-4 sm:p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">My Library</h1>
        <LogoutButton />
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["All", "WantToRead", "Reading", "Finished"].map((status) => (
          <a
            key={status}
            href={`/?status=${status}${searchQuery ? `&search=${searchQuery}` : ""}`}
            className={`px-3 sm:px-4 py-2 text-sm sm:text-base rounded border ${
              statusFilter === status
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
            }`}
          >
            {status}
          </a>
        ))}
      </div>

      {/* Search Bar */}
      <form className="mb-4 flex flex-wrap gap-2">
        <input
          name="search"
          type="text"
          placeholder="Search by title or author..."
          defaultValue={searchQuery}
          className="flex-1 min-w-[150px] p-2 border rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-700"
        >
          Search
        </button>
        {searchQuery && (
          <a
            href={`/?status=${statusFilter}`}
            className="px-4 py-2 border rounded hover:bg-gray-50"
          >
            Clear
          </a>
        )}
      </form>

      {/* Add Book Form */}
      <form action={addBook} className="mb-8 p-4 border rounded-lg">
        <div className="flex flex-wrap gap-4">
          <input
            name="title"
            placeholder="Book title"
            className="flex-1 min-w-[150px] p-2 border rounded"
            required
          />
          <input
            name="author"
            placeholder="Author"
            className="flex-1 min-w-[150px] p-2 border rounded"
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
        <p className="text-gray-500">
          {searchQuery
            ? `No books match "${searchQuery}" in ${statusFilter}.`
            : `No books in ${statusFilter}.`}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {books.map((book) => (
            <div key={book.id} className="border p-4 rounded-lg flex flex-col">
              <h2 className="text-lg sm:text-xl font-semibold truncate">
                {book.title}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                by {book.author}
              </p>
              <p className="text-xs sm:text-sm text-gray-500">
                Status: {book.status}
              </p>
              <RatingStars bookId={book.id} currentRating={book.rating} />
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <UpdateStatusButton
                  bookId={book.id}
                  currentStatus={book.status}
                />
                <DeleteBookButton bookId={book.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
