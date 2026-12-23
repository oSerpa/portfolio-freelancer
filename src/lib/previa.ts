import { ramos } from "@/data/ramos";

// A prévia inteira cabe no link: nome, ramo e cor. Não precisa de banco de dados.
export type DadosPrevia = { nome: string; ramo: string; cor: string };

export const LIMITE_NOME = 40;

// Começo da descrição que a prévia preenche no formulário de orçamento.
export const PREFIXO_PREVIA = "Montei uma prévia no site";

export const buscarRamo = (id: string) => ramos.find((r) => r.id === id) ?? ramos[ramos.length - 1];

export function lerPrevia(p: { n?: unknown; r?: unknown; c?: unknown }): DadosPrevia {
  const texto = (v: unknown) => (typeof v === "string" ? v : "");
  const ramo = buscarRamo(texto(p.r));
  return {
    nome: texto(p.n).replace(/\s+/g, " ").trim().slice(0, LIMITE_NOME),
    ramo: ramo.id,
    cor: /^[0-9a-f]{6}$/i.test(texto(p.c)) ? texto(p.c).toLowerCase() : ramo.cor,
  };
}

export const consultaPrevia = (d: DadosPrevia) => new URLSearchParams({ n: d.nome.trim(), r: d.ramo, c: d.cor }).toString();

export function resumoPrevia(d: DadosPrevia, link: string) {
  return [`Negócio: ${d.nome.trim()}`, `Ramo: ${buscarRamo(d.ramo).nome}`, `Cor: #${d.cor}`, `Prévia: ${link}`].join("\n");
}

export const mensagemPrevia = (d: DadosPrevia, link: string) =>
  `Olá, Serpa! Montei a prévia do meu site e quero um orçamento.\n\n${resumoPrevia(d, link)}`;

/* ---------- Cores: a pessoa escolhe qualquer uma, então o contraste é calculado ---------- */

const canais = (hex: string) => [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));

function luminancia(hex: string) {
  const [r, g, b] = canais(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a: string, b: string) {
  const [x, y] = [luminancia(a), luminancia(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

// Mistura duas cores. peso 0 devolve a primeira, peso 1 devolve a segunda.
export function misturar(a: string, b: string, peso: number) {
  const cb = canais(b);
  return canais(a).map((v, i) => Math.round(v + (cb[i] - v) * peso).toString(16).padStart(2, "0")).join("");
}

const ESCURO = "141312";
const CLARO = "ffffff";

export function paleta(escolhida: string) {
  // Branco ou quase branco sumiria no fundo claro, então escurece um pouco.
  const cor = contraste(escolhida, CLARO) < 1.3 ? misturar(escolhida, ESCURO, 0.16) : escolhida;
  const claro = misturar(cor, CLARO, 0.9);
  // Versão da cor que dá para ler como texto em fundo claro.
  let texto = cor;
  for (let p = 0.1; contraste(texto, claro) < 4.5 && p <= 1; p += 0.1) texto = misturar(cor, "000000", p);
  const hex = {
    cor,
    sobre: contraste(cor, ESCURO) >= contraste(cor, CLARO) ? ESCURO : CLARO,
    texto,
    claro,
    medio: misturar(cor, CLARO, 0.6),
    fundo: misturar(cor, ESCURO, 0.72),
  };
  return Object.fromEntries(Object.entries(hex).map(([k, v]) => [k, `#${v}`])) as typeof hex;
}
