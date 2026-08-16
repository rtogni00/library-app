export interface Book {
  id: string;
  title: string;
  author: string;
  status: "WantToRead" | "Reading" | "Finished";
  rating: number | null;
  dateAdded: string;
}
