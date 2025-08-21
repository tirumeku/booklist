"use client";

import Image from 'next/image';
import { Heart } from 'lucide-react';
import type { Book } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';

interface BookItemProps {
  book: Book;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  isLoaded: boolean;
}

export function BookItem({ book, isFavorite, onToggleFavorite, isLoaded }: BookItemProps) {
    if (!isLoaded) {
        return <BookItemSkeleton />;
    }
    
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative w-full aspect-[2/3]">
          <Image
            src={book.coverImage}
            alt={`Cover of ${book.title}`}
            fill
            className="object-cover"
            data-ai-hint={book.imageHint}
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="font-headline text-lg mb-1">{book.title}</CardTitle>
        <CardDescription className="font-body text-sm text-muted-foreground">{book.author}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          variant="ghost"
          size="icon"
          className="w-full text-accent hover:text-accent"
          onClick={() => onToggleFavorite(book.id)}
          aria-label={isFavorite ? `Remove ${book.title} from favorites` : `Add ${book.title} to favorites`}
        >
          <Heart className={cn("h-6 w-6 transition-colors", isFavorite ? 'fill-current text-accent' : 'text-gray-400')} />
        </Button>
      </CardFooter>
    </Card>
  );
}

export function BookItemSkeleton() {
    return (
      <Card className="flex flex-col h-full overflow-hidden">
        <CardHeader className="p-0">
          <Skeleton className="w-full aspect-[2/3]" />
        </CardHeader>
        <CardContent className="flex-grow p-4">
          <Skeleton className="h-6 w-3/4 mb-2" />
          <Skeleton className="h-4 w-1/2" />
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Skeleton className="h-10 w-full rounded-lg" />
        </CardFooter>
      </Card>
    );
}
