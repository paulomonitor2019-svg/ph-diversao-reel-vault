import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Heart } from "lucide-react";
import { moviesOptions, pageHead } from "../services/api";
import { useFavorites } from "../components/catalog/favorites";
import { Empty, Loading, MovieCard } from "../components/catalog/ui";
export const Route = createFileRoute("/favoritos")({
  loader: ({ context }) => context.queryClient.ensureQueryData(moviesOptions()),
  head: () => pageHead("Meus favoritos"),
  pendingComponent: Loading,
  component: Favorites,
});
function Favorites() {
  const { data } = useSuspenseQuery(moviesOptions());
  const { ids, ready } = useFavorites();
  const movies = data.filter((m) => ids.includes(m.id));
  return (
    <main className="favorites-page">
      <span className="eyebrow">
        <Heart size={14} /> SUA SELEÇÃO PESSOAL
      </span>
      <h1>
        Histórias que ficam<span>.</span>
      </h1>
      <p className="page-intro">Seus filmes favoritos, reunidos em um só lugar.</p>
      {!ready ? (
        <Loading />
      ) : movies.length ? (
        <>
          <div className="grid-heading">
            <h3>Meus favoritos</h3>
            <span>
              {movies.length} {movies.length === 1 ? "filme salvo" : "filmes salvos"}
            </span>
          </div>
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </>
      ) : (
        <Empty
          title="Sua próxima história favorita está esperando"
          text="Toque no coração de um filme para guardá-lo aqui."
        />
      )}
      <p className="catalog-disclaimer">
        Seus favoritos são salvos apenas neste navegador, sem necessidade de conta.
      </p>
    </main>
  );
}
