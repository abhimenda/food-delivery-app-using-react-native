import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type FavoritesContextType = {
  favoriteRestaurantIds: string[];
  toggleFavorite: (restaurantId: string) => void;
  isFavorite: (restaurantId: string) => boolean;
};

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favoriteRestaurantIds, setFavoriteRestaurantIds] = useState<string[]>([]);

  useEffect(() => {
    AsyncStorage.getItem("favorites:restaurants").then((v) => {
      if (v) setFavoriteRestaurantIds(JSON.parse(v));
    });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("favorites:restaurants", JSON.stringify(favoriteRestaurantIds));
  }, [favoriteRestaurantIds]);

  const toggleFavorite = (restaurantId: string) => {
    setFavoriteRestaurantIds((prev) =>
      prev.includes(restaurantId) ? prev.filter((id) => id !== restaurantId) : [...prev, restaurantId]
    );
  };

  const isFavorite = (restaurantId: string) => favoriteRestaurantIds.includes(restaurantId);

  const value = useMemo(
    () => ({ favoriteRestaurantIds, toggleFavorite, isFavorite }),
    [favoriteRestaurantIds]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}


