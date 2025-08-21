import { BookOpen } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-card py-4 px-4 sm:px-6 lg:px-8 border-b">
      <div className="container mx-auto flex items-center">
        <BookOpen className="h-8 w-8 text-primary" />
        <h1 className="ml-3 text-3xl font-bold font-headline text-primary">
          LibreList
        </h1>
      </div>
    </header>
  );
}
