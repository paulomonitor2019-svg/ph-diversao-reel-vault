import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Play, Heart, Sparkles, ArrowUpRight } from "lucide-react";
import { moviesOptions, filterMovies, heroImage, pageHead } from "../services/api";
import { SearchBar, GenreFilter, MovieCard, Empty, Loading } from "../components/catalog/ui";
import { useFavorites } from "../components/catalog/favorites";
export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { busca?: string; genero?: string } => ({
    ...(typeof s["busca"] === "string" && s["busca"] ? { busca: s["busca"] } : {}),
    ...(typeof s["genero"] === "string" && s["genero"] ? { genero: s["genero"] } : {}),
  }),
  loaderDeps: ({ search }) => ({ busca: search.busca ?? "" }),
  loader: ({ context, deps }) => context.queryClient.ensureQueryData(moviesOptions(deps.busca)),
  head: () => ({
    ...pageHead("Filmes para toda a família e diversão"),
    meta: [
      ...pageHead("Filmes para toda a família e diversão").meta,
      { property: "og:image", content: heroImage },
      { name: "twitter:image", content: heroImage },
    ],
  }),
  pendingComponent: Loading,
  component: Index,
});
function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data } = useSuspenseQuery(moviesOptions(search.busca ?? ""));
  const movies = filterMovies(data, "", search.genero ?? "");
  const { ids, toggle, ready } = useFavorites();
  return (
    <main>
      <section className="cinema-hero">
        <img
          className="hero-image"
          src={heroImage}
          alt="Astronauta diante de um horizonte de outro planeta"
          width={1792}
          height={1008}
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="eyebrow">
            <span className="live-dot" /> HISTÓRIAS QUE CONECTAM
          </span>
          <h1>
            Filmes para toda a<br />
            família e <span>diversão.</span>
          </h1>
          <p className="hero-intro">
            Grandes histórias. Novas descobertas.
            <br />
            Seu próximo filme favorito está aqui.
          </p>
          <div className="featured-label">
            <span>EM DESTAQUE</span>
            <span className="tiny-line" />
          </div>
          <h2>Além do Horizonte</h2>
          <div className="featured-meta">
            <span className="hero-rating">★ 8.7</span>
            <span>2025</span>
            <span>Ficção científica</span>
            <span>2h 22min</span>
            <span className="age-badge">12</span>
          </div>
          <p className="hero-synopsis">
            Uma viagem além das estrelas. Uma descoberta que
            <br className="desktop-break" /> pode mudar o destino da humanidade.
          </p>
          <div className="hero-actions">
            <Link to="/filmes/$id" params={{ id: "1" }} className="button primary">
              <Play size={17} fill="currentColor" />
              Explorar filme
            </Link>
            <button
              className="button secondary"
              onClick={() => toggle("1")}
              disabled={!ready}
              aria-pressed={ids.includes("1")}
            >
              <Heart size={17} fill={ids.includes("1") ? "currentColor" : "none"} />
              {ids.includes("1") ? "Favoritado" : "Favoritar"}
            </button>
          </div>
        </div>
        <span className="hero-side-note">UMA NOVA HISTÓRIA A CADA ESCOLHA</span>
        <div className="hero-bottom">
          <span>
            <span className="hero-index">01</span> / 06
          </span>
          <a href="#catalogo">
            Explore o catálogo <ArrowRight size={15} />
          </a>
        </div>
      </section>
      <section className="catalog-section" id="catalogo">
        <div className="section-heading">
          <div>
            <span className="eyebrow">DÊ PLAY NA CURIOSIDADE</span>
            <h2>
              Encontre sua próxima história<span>.</span>
            </h2>
          </div>
          <span className="catalog-caption">Um filme para cada momento.</span>
        </div>
        <SearchBar
          value={search.busca ?? ""}
          onChange={(busca) =>
            navigate({
              search: (prev) => {
                const { busca: old, ...rest } = prev;
                return { ...rest, ...(busca ? { busca } : {}) };
              },
              replace: true,
            })
          }
        />
        <div className="filter-row">
          <GenreFilter
            value={search.genero ?? ""}
            onChange={(genero) =>
              navigate({
                search: (prev) => {
                  const { genero: old, ...rest } = prev;
                  return { ...rest, ...(genero ? { genero } : {}) };
                },
                replace: true,
              })
            }
          />
          <span className="result-count">
            {movies.length} {movies.length === 1 ? "filme" : "filmes"}
          </span>
        </div>
        <div className="grid-heading">
          <h3>
            {search.busca
              ? "Resultados da busca"
              : search.genero
                ? `Filmes de ${search.genero}`
                : "Escolhidos para você"}
          </h3>
          <span>
            <Sparkles size={14} /> Boas histórias, sem fim
          </span>
        </div>
        {movies.length ? (
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <Empty />
        )}
        <div className="family-strip">
          <div className="family-icon">
            <FilmIcon />
          </div>
          <div>
            <span className="eyebrow">JUNTOS É AINDA MELHOR</span>
            <h3>A próxima sessão é em família.</h3>
            <p>Descubra mundos mágicos e histórias para compartilhar.</p>
          </div>
          <Link to="/" search={{ genero: "Animação" }} className="button secondary">
            Explorar animações <ArrowUpRight size={17} />
          </Link>
        </div>
        <p className="catalog-disclaimer">
          Catálogo demonstrativo com filmes e notas fictícios. Aqui, a imaginação é a protagonista.
        </p>
      </section>
    </main>
  );
}
function FilmIcon() {
  return <Play size={28} fill="currentColor" />;
}
