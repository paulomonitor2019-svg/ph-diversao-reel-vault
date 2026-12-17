import { Link } from "@tanstack/react-router";
import { Heart, Play, Search, ArrowUpRight, Film, UserRound, X, Sparkles } from "lucide-react";
import { useState } from "react";
import { genres, type Movie } from "../../services/api";
import { useFavorites } from "./favorites";
export function Brand() {
  return (
    <span className="brand">
      <span className="brand-symbol">
        <Play size={19} fill="currentColor" />
      </span>
      <span>
        PH <b>Diversão</b>
        <span className="brand-dot">.</span>
      </span>
    </span>
  );
}
export function Header() {
  const { ids, ready } = useFavorites();
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" aria-label="PH Diversão — início">
          <Brand />
        </Link>
        <nav aria-label="Navegação principal">
          <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "nav-active" }}>
            Início
          </Link>
          <Link to="/favoritos" activeProps={{ className: "nav-active" }}>
            <Heart size={16} /> Favoritos{" "}
            {ready && ids.length > 0 && <span className="count">{ids.length}</span>}
          </Link>
        </nav>
        <Link to="/login" className="login-link">
          <UserRound size={17} />
          <span>Entrar</span>
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <Brand />
        <p>Uma boa história muda o seu dia.</p>
      </div>
      <p>
        Filmes fictícios. Diversão de verdade.
        <br />
        <span>© {new Date().getUTCFullYear()} PH Diversão · Feito para quem ama cinema.</span>
      </p>
      <span className="footer-note">
        <Film size={15} /> Só mais um filme.
      </span>
    </footer>
  );
}
export function MovieCard({ movie }: { movie: Movie }) {
  const { ids, toggle, ready } = useFavorites();
  const saved = ids.includes(movie.id);
  return (
    <article className="movie-card">
      <div className="poster-wrap">
        <Link
          to="/filmes/$id"
          params={{ id: movie.id }}
          aria-label={`Ver detalhes de ${movie.titulo}`}
        >
          <img
            src={movie.cartaz}
            alt={`Cartaz de ${movie.titulo}`}
            width={342}
            height={512}
            loading="lazy"
          />
          <div className="poster-title">
            <span>PH ORIGINAL</span>
            <strong>{movie.titulo}</strong>
          </div>
          <span className="poster-play">
            <Play size={20} fill="currentColor" />
          </span>
        </Link>
        <span className="rating">
          <span>★</span> {movie.nota.toFixed(1)}
        </span>
        <button
          className={`favorite-icon ${saved ? "is-saved" : ""}`}
          onClick={() => toggle(movie.id)}
          aria-label={`${saved ? "Remover dos favoritos" : "Favoritar"} ${movie.titulo}`}
          aria-pressed={saved}
          disabled={!ready}
        >
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <Link className="movie-title" to="/filmes/$id" params={{ id: movie.id }}>
        {movie.titulo}
      </Link>
      <p className="movie-meta">
        {movie.ano}
        <span>•</span>
        {movie.genero}
        <span className="movie-age">{movie.classificacao}</span>
      </p>
    </article>
  );
}
export function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="search-bar">
      <Search size={20} />
      <input
        aria-label="Buscar filmes por título"
        placeholder="Qual filme você quer descobrir hoje?"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value ? (
        <button aria-label="Limpar busca" onClick={() => onChange("")}>
          <X size={18} />
        </button>
      ) : (
        <span className="search-hint">Encontre sua próxima história</span>
      )}
    </div>
  );
}
export function GenreFilter({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="genre-filters" aria-label="Filtrar por gênero">
      {["Todos", ...genres].map((g) => (
        <button
          key={g}
          onClick={() => onChange(g === "Todos" ? "" : g)}
          aria-pressed={(g === "Todos" ? "" : g) === value}
          className={(g === "Todos" ? "" : g) === value ? "selected" : ""}
        >
          {g === "Todos" && <Sparkles size={14} />} {g}
        </button>
      ))}
    </div>
  );
}
export function Loading() {
  return (
    <div role="status" className="loading-state">
      <span className="loading-dot" />
      Carregando novas histórias…
    </div>
  );
}
export function Empty({
  title = "Nenhum filme encontrado",
  text = "Tente outro título ou escolha um gênero diferente.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <div className="empty-state">
      <Film size={40} />
      <h2>{title}</h2>
      <p>{text}</p>
      <Link to="/" search={{}} className="button secondary">
        Explorar catálogo
      </Link>
    </div>
  );
}
export function AuthScreen({ signup = false }: { signup?: boolean }) {
  const [sent, setSent] = useState(false);
  return (
    <main className="auth-page">
      <div className="auth-card">
        <span className="eyebrow">SEU PRÓXIMO FILME COMEÇA AQUI</span>
        <h1>{signup ? "Faça parte da diversão." : "Bom ter você por aqui."}</h1>
        <p>
          {signup
            ? "Crie sua conta e descubra novas histórias."
            : "Entre para continuar sua jornada pelo cinema."}
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          {signup && (
            <label>
              Nome
              <input name="name" required autoComplete="name" placeholder="Seu nome" />
            </label>
          )}
          <label>
            E-mail
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="voce@exemplo.com"
            />
          </label>
          <label>
            Senha
            <input
              type="password"
              name="password"
              required
              minLength={6}
              autoComplete={signup ? "new-password" : "current-password"}
              placeholder="Pelo menos 6 caracteres"
            />
          </label>
          <button className="button primary" type="submit">
            {signup ? "Criar conta" : "Entrar"}
            <ArrowUpRight size={18} />
          </button>
        </form>
        {sent && (
          <p role="status" className="demo-message">
            Esta é uma demonstração visual.{" "}
            {signup ? "Nenhuma conta foi criada." : "O acesso às contas ainda não está disponível."}
          </p>
        )}
        <p className="auth-switch">
          {signup ? "Já tem uma conta?" : "Ainda não tem uma conta?"}{" "}
          <Link to={signup ? "/login" : "/cadastro"}>{signup ? "Entrar" : "Cadastre-se"}</Link>
        </p>
        <div className="demo-note">Versão demonstrativa · Nenhum dado é enviado ou salvo.</div>
      </div>
    </main>
  );
}
