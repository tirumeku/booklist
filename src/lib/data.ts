export interface Book {
  id: number;
  title: string;
  author: string;
  coverImage: string;
  imageHint: string;
  description: string;
}

export const books: Book[] = [
  {
    id: 1,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    coverImage: "https://placehold.co/300x450.png",
    imageHint: "book cover",
    description: "A novel about the serious issues of rape and racial inequality, but it is also a story about the innocence of childhood and the importance of empathy."
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    coverImage: "https://placehold.co/300x450.png",
    imageHint: "dystopian art",
    description: "A dystopian social science fiction novel and cautionary tale about the dangers of totalitarianism, government overreach, and the loss of individuality."
  },
  {
    id: 3,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    coverImage: "https://placehold.co/300x450.png",
    imageHint: "art deco",
    description: "A critique of the American Dream, set in the Roaring Twenties on Long Island, exploring themes of decadence, idealism, and social upheaval."
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    coverImage: "https://placehold.co/300x450.png",
    imageHint: "regency portrait",
    description: "A romantic novel of manners that charts the emotional development of the protagonist, Elizabeth Bennet, who learns the error of making hasty judgments."
  },
  {
    id: 5,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    coverImage: "https://placehold.co/300x450.png",
    imageHint: "city teenager",
    description: "A story about a few days in the life of a troubled teenager, Holden Caulfield, who has just been expelled from his prep school."
  },
  {
    id: 6,
    title: "Moby Dick",
    author: "Herman Melville",
    coverImage: "https://placehold.co/300x450.png",
    imageHint: "whale ship",
    description: "The saga of Captain Ahab and his obsessive quest to exact revenge on the giant white sperm whale, Moby Dick, that bit off his leg."
  },
    {
    id: 7,
    title: "War and Peace",
    author: "Leo Tolstoy",
    coverImage: "https://placehold.co/300x450.png",
    imageHint: "napoleonic war",
    description: "A historical novel that chronicles the history of the French invasion of Russia and the impact of the Napoleonic era on Tsarist society through the stories of five Russian aristocratic families."
  },
  {
    id: 8,
    title: "The Lord of the Rings",
    author: "J.R.R. Tolkien",
    coverImage: "https://placehold.co/300x450.png",
    imageHint: "fantasy landscape",
    description: "An epic high-fantasy novel. The story began as a sequel to Tolkien's 1937 fantasy novel The Hobbit, but eventually developed into a much larger work."
  }
];
