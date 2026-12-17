import p0 from "../assets/poster-0.asset.json";
import p1 from "../assets/poster-1.asset.json";
import p2 from "../assets/poster-2.asset.json";
import p3 from "../assets/poster-3.asset.json";
import p4 from "../assets/poster-4.asset.json";
import p5 from "../assets/poster-5.asset.json";
import horizon from "../assets/horizon.asset.json";
import { queryOptions } from "@tanstack/react-query";
export const heroImage = horizon.url;
export const genres = ["Ação", "Comédia", "Drama", "Ficção", "Terror", "Animação"];
export interface Movie {
  id: string;
  titulo: string;
  ano: number;
  genero: string;
  nota: number;
  duracao: number;
  sinopse: string;
  cartaz: string;
  classificacao: string;
}
export const demoMovies: Movie[] = [
  {
    id: "1",
    titulo: "Além do Horizonte",
    ano: 2025,
    genero: "Ficção",
    nota: 8.7,
    duracao: 142,
    cartaz: p0.url,
    classificacao: "12",
    sinopse:
      "Em um futuro não tão distante, uma astronauta parte em busca de um novo lar para a humanidade. Do outro lado das estrelas, ela descobre que a maior viagem é aquela que nos leva de volta a quem somos.",
  },
  {
    id: "2",
    titulo: "O Bosque Encantado",
    ano: 2025,
    genero: "Animação",
    nota: 9.1,
    duracao: 96,
    cartaz: p1.url,
    classificacao: "L",
    sinopse:
      "Uma pequena raposa e um pássaro corajoso embarcam em uma aventura para proteger seu bosque. Entre amigos inesperados e descobertas mágicas, eles aprendem que juntos podem transformar o mundo.",
  },
  {
    id: "3",
    titulo: "Código da Meia-Noite",
    ano: 2024,
    genero: "Ação",
    nota: 8.2,
    duracao: 118,
    cartaz: p2.url,
    classificacao: "16",
    sinopse:
      "Uma investigadora recebe uma mensagem que muda tudo. Com apenas uma noite para desvendar uma conspiração, ela percorre as ruas de uma cidade onde ninguém é quem parece ser.",
  },
  {
    id: "4",
    titulo: "Um Verão por Acaso",
    ano: 2025,
    genero: "Comédia",
    nota: 7.9,
    duracao: 104,
    cartaz: p3.url,
    classificacao: "12",
    sinopse:
      "Uma viagem que deu errado, uma mala trocada e um encontro improvável. Em uma cidade à beira-mar, dois desconhecidos descobrem que os melhores planos são os que a vida inventa.",
  },
  {
    id: "5",
    titulo: "O Tempo que Ficou",
    ano: 2024,
    genero: "Drama",
    nota: 8.6,
    duracao: 126,
    cartaz: p4.url,
    classificacao: "12",
    sinopse:
      "Ao voltar à casa onde cresceu, um escritor encontra cartas que nunca foram enviadas. Uma história sensível sobre memória, reencontros e as pequenas coisas que permanecem.",
  },
  {
    id: "6",
    titulo: "A Casa das Sombras",
    ano: 2025,
    genero: "Terror",
    nota: 7.8,
    duracao: 109,
    cartaz: p5.url,
    classificacao: "16",
    sinopse:
      "Uma casa antiga guarda mais que lembranças. Quando uma família se muda para uma propriedade isolada, sons vindos de um quarto trancado revelam um segredo que deveria ter sido esquecido.",
  },
];
export function filterMovies(movies: Movie[], busca = "", genero = "") {
  const normalized = busca
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  return movies.filter(
    (m) =>
      m.titulo
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .includes(normalized) &&
      (!genero || m.genero === genero),
  );
}
// O back-end Java usa alguns nomes diferentes dos da tela
// (duracaoMinutos, urlCartaz e id numérico). Esta função traduz
// a resposta da API para o formato Movie que a tela já conhece.
interface ApiMovie {
  id: number | string;
  titulo: string;
  ano: number;
  genero: string;
  nota: number;
  duracao?: number;
  duracaoMinutos?: number;
  sinopse: string;
  cartaz?: string;
  urlCartaz?: string;
  classificacao: string;
}

function fromApiMovie(apiMovie: ApiMovie): Movie {
  const demo = demoMovies.find((m) => m.id === String(apiMovie.id));
  return {
    id: String(apiMovie.id),
    titulo: apiMovie.titulo,
    ano: apiMovie.ano,
    genero: apiMovie.genero === "Ficção científica" ? "Ficção" : apiMovie.genero,
    nota: apiMovie.nota,
    duracao: apiMovie.duracao ?? apiMovie.duracaoMinutos ?? 0,
    sinopse: apiMovie.sinopse,
    cartaz: apiMovie.cartaz || apiMovie.urlCartaz || demo?.cartaz || "",
    classificacao: apiMovie.classificacao,
  };
}

export async function getMovies(busca = ""): Promise<Movie[]> {
  const base = import.meta.env["VITE_API_URL"];
  if (!base) return filterMovies(demoMovies, busca);
  const response = await fetch(
    `${base.replace(/\/$/, "")}/api/filmes${busca ? `?busca=${encodeURIComponent(busca)}` : ""}`,
  );
  if (!response.ok) throw new Error("Não foi possível carregar os filmes. Tente novamente.");
  const filmes: ApiMovie[] = await response.json();
  return filmes.map(fromApiMovie);
}
export async function getMovie(id: string): Promise<Movie | null> {
  const base = import.meta.env["VITE_API_URL"];
  if (!base) return demoMovies.find((m) => m.id === id) ?? null;
  const response = await fetch(`${base.replace(/\/$/, "")}/api/filmes/${encodeURIComponent(id)}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Não foi possível carregar o filme.");
  return fromApiMovie(await response.json());
}
export const moviesOptions = (busca = "") =>
  queryOptions({ queryKey: ["filmes", busca], queryFn: () => getMovies(busca) });
export const movieOptions = (id: string) =>
  queryOptions({ queryKey: ["filme", id], queryFn: () => getMovie(id) });
export function toggleFavorite(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
}
export function pageHead(
  title: string,
  description = "Descubra novas histórias no PH Diversão. Um catálogo de filmes para todos os momentos.",
) {
  return {
    meta: [
      { title: `${title} | PH Diversão` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | PH Diversão` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
