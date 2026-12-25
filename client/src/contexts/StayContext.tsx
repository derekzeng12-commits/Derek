import { createContext, useContext, useState, type ReactNode } from "react";
const StayContext = createContext<{
  favorites: string[];
  toggleFavorite: (id: string) => void;
}>({ favorites: [], toggleFavorite: () => {} });
export function StayProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("away-favorites") || "[]");
      return Array.isArray(saved)
        ? saved.filter(id => typeof id === "string")
        : [];
    } catch {
      return [];
    }
  });
  function toggleFavorite(id: string) {
    setFavorites(previous => {
      const next = previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id];
      try {
        localStorage.setItem("away-favorites", JSON.stringify(next));
      } catch {}
      return next;
    });
  }
  return (
    <StayContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </StayContext.Provider>
  );
}
export const useStays = () => useContext(StayContext);
