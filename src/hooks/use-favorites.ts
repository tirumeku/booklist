"use client";

import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'librelist-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (storedFavorites) {
        setFavorites(new Set(JSON.parse(storedFavorites)));
      }
    } catch (error) {
      console.error("Failed to load favorites from local storage", error);
    }
    setIsLoaded(true);
  }, []);

  const updateLocalStorage = (newFavorites: Set<number>) => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(newFavorites)));
    } catch (error) {
      console.error("Failed to save favorites to local storage", error);
    }
  };

  const toggleFavorite = useCallback((bookId: number) => {
    setFavorites(prevFavorites => {
      const newFavorites = new Set(prevFavorites);
      if (newFavorites.has(bookId)) {
        newFavorites.delete(bookId);
      } else {
        newFavorites.add(bookId);
      }
      updateLocalStorage(newFavorites);
      return newFavorites;
    });
  }, []);

  const isFavorite = useCallback((bookId: number) => {
    return favorites.has(bookId);
  }, [favorites]);

  return { favorites, toggleFavorite, isFavorite, isLoaded };
}
