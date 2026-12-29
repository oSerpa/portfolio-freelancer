import { Outfit, Playfair_Display } from "next/font/google";
import { buscarRamo, paleta, type DadosPrevia } from "@/lib/previa";
import Arte from "./Arte";

// Sem preload: a fonte só baixa quando algum ramo que usa ela aparece na tela.
const serifa = Playfair_Display({ subsets: ["latin"], preload: false });
const redonda = Outfit({ subsets: ["latin"], preload: false });

const fontes = { grossa: "var(--font-bricolage)", serifa: serifa.style.fontFamily, redonda: redonda.style.fontFamily };

// Tamanho do nome conforme a palavra mais longa e o total de letras, para nunca cortar.
function tamanhoNome(nome: string, coluna: number, maximo: number) {
  const palavra = Math.max(...nome.split(" ").map((p) => p.length));
  return Math.min(maximo, coluna / (palavra * 0.66), (coluna * 2.4) / (nome.length * 0.6));
}

/*
  O site de exemplo com o nome, o ramo e a cor da pessoa. O layout reage à largura do quadro (container query),
  então o mesmo componente serve para a moldura de computador, a de celular e a página inteira.
*/
export default function SitePrevia({ dados, navegavel = false }: { dados: DadosPrevia; navegavel?: boolean }) {
  const ramo = buscarRamo(dados.ramo);
  const nome = dados.nome.trim() || ramo.exemplo;
  const c = paleta(dados.cor);
  const fonte = { fontFamily: fontes[ramo.fonte] };
  const { estilo } = ramo;

  const cartaz = estilo === "cartaz";
  const suave = estilo === "suave";
  const fundo = cartaz ? c.cor : suave ? c.claro : "#fbfaf7";
  const tinta = cartaz ? c.sobre : "#1b1917";
  const canto = suave ? "rounded-full" : "";
  const botao = cartaz ? { background: c.sobre, color: c.cor } : { background: c.cor, color: c.sobre };

  const largo = tamanhoNome(nome, 46, cartaz ? 10 : 8.5);
  const estreito = tamanhoNome(nome, 86, 18);
  const tamanhos = { "--largo": `min(${largo}cqw, ${largo * 12}px)`, "--estreito": `${estreito}cqw` } as React.CSSProperties;

  // Na moldura os itens são só desenho. Na página inteira viram links de verdade.
  const Item = ({ para, ...resto }: { para: string } & React.HTMLAttributes<HTMLElement>) => (navegavel ? <a href={`#${para}`} {...resto} /> : <span {...resto} />);
  const Titulo = navegavel ? "h1" : "p";
  const Subtitulo = navegavel ? "h2" : "p";
  const id = (v: string) => (navegavel ? v : undefined);

  return (
    <div className="@container font-sans [&_*]:transition-colors [&_*]:duration-500" style={{ background: fundo, color: tinta }}>
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-5 @3xl:px-12">
        <span className="min-w-0 truncate text-lg font-semibold" style={fonte}>{nome}</span>
        <span className="hidden shrink-0 items-center gap-8 text-sm @3xl:flex">
          <Item para="servicos">Serviços</Item>
          <Item para="contato">Contato</Item>
          <Item para="contato" className={`px-5 py-2.5 font-semibold ${canto}`} style={botao}>{ramo.botao}</Item>
        </span>
        <span className="flex w-6 shrink-0 flex-col gap-1.5 @3xl:hidden" aria-hidden><i className="h-0.5 bg-current" /><i className="h-0.5 bg-current" /></span>
      </div>

      <div className={`mx-auto grid max-w-[1200px] items-center gap-10 px-6 pb-14 pt-8 @3xl:grid-cols-[1.15fr_1fr] @3xl:px-12 @3xl:pb-20 ${estilo === "editorial" ? "border-t border-black/10 @3xl:pt-14" : "@3xl:pt-10"}`}>
        <div className="min-w-0">
          <Titulo
            className={`break-words text-[length:var(--estreito)] @3xl:text-[length:var(--largo)] ${cartaz ? "font-extrabold uppercase leading-none tracking-[-0.03em]" : suave ? "font-semibold leading-[1.02] tracking-tight" : "font-semibold leading-[0.98] tracking-[-0.025em]"}`}
            style={{ ...fonte, ...tamanhos, color: cartaz ? undefined : c.texto }}
          >
            {nome}
          </Titulo>
          <p className="mt-6 max-w-md text-lg leading-relaxed @3xl:text-xl">{ramo.chamada}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Item para="contato" className={`px-7 py-4 font-semibold ${canto}`} style={botao}>{ramo.botao}</Item>
            <Item para="servicos" className="border-b border-current pb-1 font-medium">Ver serviços</Item>
          </div>
        </div>
        <div
          className={`flex aspect-square items-end justify-center overflow-hidden @3xl:aspect-[5/6] ${suave ? "rounded-t-full" : ""}`}
          style={{ background: suave ? "#ffffff" : cartaz ? c.medio : c.claro }}
        >
          <Arte ramo={ramo.id} cores={c} className="h-full w-full" />
        </div>
      </div>

      <div id={id("servicos")} className="scroll-mt-12 bg-white text-[#1b1917]">
        <div className="mx-auto max-w-[1200px] px-6 py-14 @3xl:px-12 @3xl:py-24">
          <Subtitulo className="text-3xl font-semibold tracking-tight @3xl:text-5xl" style={fonte}>{ramo.tituloServicos}</Subtitulo>
          <div className="mt-8 grid gap-x-10 @3xl:mt-12 @3xl:grid-cols-3">
            {ramo.servicos.map(([titulo, texto]) => (
              <div key={titulo} className="border-t-2 py-6" style={{ borderColor: c.cor }}>
                <p className="text-2xl font-semibold" style={fonte}>{titulo}</p>
                <p className="mt-2 leading-relaxed text-black/70">{texto}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div id={id("contato")} className="scroll-mt-12" style={{ background: c.fundo, color: "#ffffff" }}>
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-14 @3xl:grid-cols-2 @3xl:items-end @3xl:px-12 @3xl:py-24">
          <Subtitulo className="text-4xl font-semibold leading-tight tracking-tight @3xl:text-6xl" style={fonte}>Fale com a gente</Subtitulo>
          <p className="text-lg text-white/80">Aqui entram o seu WhatsApp, o endereço com mapa, o horário de funcionamento e as suas redes.</p>
        </div>
      </div>
    </div>
  );
}
