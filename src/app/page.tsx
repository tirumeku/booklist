import { Header } from '@/components/header';
import { BookList } from '@/components/book-list';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <BookList />
    </main>
  );
}
