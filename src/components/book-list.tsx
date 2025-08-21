"use client";

import { BookItem, BookItemSkeleton } from '@/components/book-item';
import { useFavorites } from '@/hooks/use-favorites';
import { books } from '@/lib/data';
import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function BookList() {
  const { toggleFavorite, isFavorite, isLoaded, favorites } = useFavorites();
  const [filter, setFilter] = useState('all');

  const favoriteBooks = books.filter(book => favorites.has(book.id));
  const displayedBooks = filter === 'favorites' ? favoriteBooks : books;

  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
            <div className="text-center sm:text-left">
                <h2 className="text-3xl font-bold font-headline text-primary">Curated Collection</h2>
                <p className="text-muted-foreground mt-1">Explore our hand-picked list of timeless classics.</p>
            </div>
            <Tabs value={filter} onValueChange={setFilter} className="w-full sm:w-auto">
                <TabsList>
                    <TabsTrigger value="all">All Books</TabsTrigger>
                    <TabsTrigger value="favorites">Favorites</TabsTrigger>
                </TabsList>
            </Tabs>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {
          !isLoaded && Array.from({ length: 8 }).map((_, index) => <BookItemSkeleton key={index} />)
        }
        {
          isLoaded && displayedBooks.map(book => (
            <BookItem 
              key={book.id} 
              book={book} 
              isFavorite={isFavorite(book.id)} 
              onToggleFavorite={toggleFavorite}
              isLoaded={isLoaded}
            />
          ))
        }
      </div>
      {isLoaded && displayedBooks.length === 0 && (
        <div className="text-center col-span-full py-16 bg-card rounded-lg">
          <h3 className="text-xl font-semibold font-headline">No Favorites Yet</h3>
          <p className="text-muted-foreground mt-2">Click the heart on any book to add it to your favorites.</p>
        </div>
      )}
    </div>
  );
}
