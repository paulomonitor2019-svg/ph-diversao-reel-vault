import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Heart, ArrowLeft, Play, Clock, Star, ArrowUpRight } from "lucide-react";
import { movieOptions, pageHead } from "../services/api";
import { useFavorites } from "../components/catalog/favorites";
import { Empty, Loading } from "../components/catalog/ui";
export const Route = createFileRoute("/filmes/$id")({
  loader: async ({ context, params }) => {
    const movie = await context.queryClient.ensureQueryData(movieOptions(params.id));
    if (!movie) throw notFound();
    return movie;
  },
  head: ({ loaderData }) =>
    pageHead(loaderData?.titulo ?? "Filme não encontrado", loaderData?.sinopse),
  pendingComponent: Loading,
  notFoundComponent: () => (
    <Empty title="Filme não encontrado" text="Essa história não está no nosso catálogo." />
  ),
  component: MovieDetails,
});
function MovieDetails() {
  const { id } = Route.useParams();
  const { data: movie } = useSuspenseQuery(movieOptions(id));
  const { ids, toggle, ready } = useFavorites();
  if (!movie) return null;
  return (
    <main className="details-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={17} /> Voltar ao catálogo
      </Link>
      <div className="detail-grid">
        <div className="detail-poster">
          <img
            src={movie.cartaz}
            alt={`Cartaz de ${movie.titulo}`}
            width={342}
            height={512}
            fetchPriority="high"
          />
          <div className="poster-title">
            <span>PH ORIGINAL</span>
            <strong>{movie.titulo}</strong>
          </div>
        </div>
        <div className="detail-content">
          <span className="eyebrow">UMA HISTÓRIA PARA DESCOBRIR</span>
          <h1>{movie.titulo}</h1>
          <div className="featured-meta">
            <span className="hero-rating">
              <Star size={16} fill="currentColor" /> {movie.nota.toFixed(1)}
            </span>
            <span>{movie.ano}</span>
            <span>{movie.genero}</span>
            <span className="age-badge">{movie.classificacao}</span>
          </div>
          <p className="duration">
            <Clock size={16} /> {movie.duracao} minutos
          </p>
          <h2>Sinopse</h2>
          <p className="detail-synopsis">{movie.sinopse}</p>
          <div className="hero-actions">
            <button
              className="button primary"
              disabled={!ready}
              onClick={() => toggle(movie.id)}
              aria-pressed={ids.includes(movie.id)}
            >
              <Heart size={18} fill={ids.includes(movie.id) ? "currentColor" : "none"} />
              {ids.includes(movie.id) ? "Remover dos favoritos" : "Favoritar"}
            </button>
            <a
              className="button secondary"
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(movie.titulo + " trailer")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Play size={18} />
              Assistir trailer
              <ArrowUpRight size={15} />
            </a>
          </div>
          <p className="detail-note">
            Este filme é fictício. O link abre uma busca externa de trailers no YouTube, não um
            trailer oficial.
          </p>
        </div>
      </div>
    </main>
  );
}
