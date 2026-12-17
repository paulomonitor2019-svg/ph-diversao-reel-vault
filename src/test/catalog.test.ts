import { describe, expect, it } from "vitest";
import { demoMovies, filterMovies, getMovie, getMovies, toggleFavorite } from "../services/api";
describe("Catálogo PH Diversão", () => {
  it("busca títulos sem diferenciar acentos ou maiúsculas", () => {
    expect(filterMovies(demoMovies, "ALEM")).toEqual([demoMovies[0]]);
  });
  it("filtra cada gênero e combina com a busca", () => {
    expect(filterMovies(demoMovies, "", "Animação").map((m) => m.id)).toEqual(["2"]);
    expect(filterMovies(demoMovies, "Horizonte", "Drama")).toEqual([]);
  });
  it("retorna lista vazia quando não encontra título", () => {
    expect(filterMovies(demoMovies, "inexistente")).toEqual([]);
  });
  it("favorita sem duplicar e permite remover", () => {
    expect(toggleFavorite([], "1")).toEqual(["1"]);
    expect(toggleFavorite(["1", "2"], "1")).toEqual(["2"]);
  });
  it("usa exemplos enquanto a API não está configurada", async () => {
    expect(await getMovies()).toHaveLength(6);
    expect((await getMovie("1"))?.titulo).toBe("Além do Horizonte");
    expect(await getMovie("nao-existe")).toBeNull();
  });
});
