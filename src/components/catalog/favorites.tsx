import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toggleFavorite } from "../../services/api";
const FavoritesContext = createContext<{
  ids: string[];
  toggle: (id: string) => void;
  ready: boolean;
  error: string;
}>({ ids: [], toggle: () => {}, ready: false, error: "" });
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem("ph-diversao-favoritos") ?? "[]");
      if (Array.isArray(parsed))
        setIds(parsed.filter((id): id is string => typeof id === "string"));
    } catch {
      setError("Não foi possível recuperar os favoritos deste navegador.");
    }
    setReady(true);
  }, []);
  const toggle = (id: string) => {
    const next = toggleFavorite(ids, id);
    setIds(next);
    try {
      localStorage.setItem("ph-diversao-favoritos", JSON.stringify(next));
      setError("");
    } catch {
      setError("Seu navegador não permitiu salvar os favoritos.");
    }
  };
  return (
    <FavoritesContext.Provider value={{ ids, toggle, ready, error }}>
      {children}
      {error && (
        <p role="status" className="storage-notice">
          {error}
        </p>
      )}
    </FavoritesContext.Provider>
  );
}
export const useFavorites = () => useContext(FavoritesContext);
