"use client";

import { useEffect, useRef, useState } from "react";
import { linkWhatsApp } from "@/data/site";
import { coresPrevia, ramos } from "@/data/ramos";
import { LIMITE_NOME, PREFIXO_PREVIA, buscarRamo, consultaPrevia, lerPrevia, mensagemPrevia, resumoPrevia, type DadosPrevia } from "@/lib/previa";
import TextoRevelado from "./fx/TextoRevelado";
import RotuloSecao from "./RotuloSecao";
import Quadro from "./previa/Quadro";
import SitePrevia from "./previa/SitePrevia";

const enderecoExemplo = (nome: string) => `${nome.normalize("NFD").replace(/[^a-zA-Z0-9]/g, "").toLowerCase() || "seunegocio"}.com.br`;

export default function SuaPrevia() {
  const [dados, setDados] = useState<DadosPrevia>({ nome: "", ramo: "barbearia", cor: buscarRamo("barbearia").cor });
  const [corEscolhida, setCorEscolhida] = useState(false);
  const [faltaNome, setFaltaNome] = useState(false);
  const [origem, setOrigem] = useState("");
  const campoNome = useRef<HTMLInputElement>(null);

  // Quem volta da página inteira para editar traz a prévia no endereço.
  useEffect(() => {
    setOrigem(window.location.origin);
    const p = new URLSearchParams(window.location.search);
    if (!p.has("r")) return;
    setDados(lerPrevia({ n: p.get("n"), r: p.get("r"), c: p.get("c") }));
    setCorEscolhida(true);
  }, []);

  const mudarCor = (cor: string) => { setDados((d) => ({ ...d, cor })); setCorEscolhida(true); };
  // Enquanto a pessoa não escolhe uma cor, cada ramo mostra a cor sugerida dele.
  const mudarRamo = (ramo: string) => setDados((d) => ({ ...d, ramo, cor: corEscolhida ? d.cor : buscarRamo(ramo).cor }));

  const caminho = `/previa?${consultaPrevia(dados)}`;
  const link = origem + caminho;
  const nomeMostrado = dados.nome.trim() || buscarRamo(dados.ramo).exemplo;

  function conferirNome(e: React.MouseEvent) {
    if (dados.nome.trim()) return true;
    e.preventDefault();
    setFaltaNome(true);
    campoNome.current?.focus();
    return false;
  }

  function irParaFormulario(e: React.MouseEvent) {
    if (!conferirNome(e)) return;
    window.dispatchEvent(new CustomEvent("escolher-tipo", { detail: { tipo: "Site", descricao: `${PREFIXO_PREVIA}.\n${resumoPrevia(dados, link)}\n` } }));
  }

  return (
    <section id="previa" className="border-b border-linha">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-36">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <RotuloSecao numero="02" nome="Sua prévia" />
          <div>
            <TextoRevelado
              className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-tight"
              linhas={[{ texto: "Veja seu site" }, { texto: "com o seu nome.", className: "text-brasa" }]}
            />
            <p className="mt-6 max-w-xl text-papel/75">Digite o nome do negócio, escolha o ramo e a cor. A prévia muda na hora e, se gostar, você me manda pronta pelo WhatsApp.</p>
          </div>
        </div>

        <div className="mt-14 grid gap-x-12 gap-y-10 lg:grid-cols-[340px_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
          <div className="min-w-0 space-y-8">
            <div>
              <label htmlFor="previa-nome" className="rotulo block text-cinza">Nome do negócio</label>
              <input
                id="previa-nome"
                ref={campoNome}
                value={dados.nome}
                maxLength={LIMITE_NOME}
                autoComplete="organization"
                placeholder={buscarRamo(dados.ramo).exemplo}
                aria-invalid={faltaNome}
                aria-describedby={faltaNome ? "previa-erro" : undefined}
                onChange={(e) => { setDados({ ...dados, nome: e.target.value }); setFaltaNome(false); }}
                className="font-display mt-2 w-full border-b border-cinza bg-transparent py-2 text-2xl font-semibold outline-none transition-colors placeholder:text-cinza/60 focus:border-brasa"
              />
              {faltaNome && <p id="previa-erro" role="alert" className="mt-2 text-sm text-brasa">Digite o nome do negócio para enviar a prévia.</p>}
            </div>

            <fieldset>
              <legend className="rotulo mb-3 text-cinza">Ramo</legend>
              <div className="flex flex-wrap gap-2">
                {ramos.map((r) => (
                  <button key={r.id} type="button" aria-pressed={dados.ramo === r.id} onClick={() => mudarRamo(r.id)} className={`border px-3 py-2 text-sm transition-colors ${dados.ramo === r.id ? "border-brasa bg-brasa text-tinta" : "border-linha text-papel/80 hover:border-papel"}`}>
                    {r.nome}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="rotulo mb-3 text-cinza">Cor da marca</legend>
              <div className="flex flex-wrap items-center gap-3">
                {coresPrevia.map(([nome, cor]) => (
                  <button key={cor} type="button" aria-label={nome} aria-pressed={dados.cor === cor} onClick={() => mudarCor(cor)} className={`h-10 w-10 border border-papel/20 outline-offset-2 ${dados.cor === cor ? "outline-2 outline-papel" : ""}`} style={{ background: `#${cor}` }} />
                ))}
                <label className="relative flex h-10 cursor-pointer items-center border border-linha px-3 text-sm text-papel/80 focus-within:border-papel hover:border-papel">
                  Outra cor
                  <input type="color" value={`#${dados.cor}`} onChange={(e) => mudarCor(e.target.value.slice(1))} aria-label="Escolher outra cor" className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
                </label>
              </div>
            </fieldset>
          </div>

          <div role="img" aria-label={`Prévia do site de ${nomeMostrado} no computador e no celular`} className="relative min-w-0 self-start md:pb-14 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="hidden border border-linha bg-tinta-2 md:mr-16 md:block">
              <div className="flex items-center gap-3 border-b border-linha px-3 py-2">
                <div className="flex gap-1">{[0, 1, 2].map((k) => <span key={k} className="h-2 w-2 rounded-full bg-linha" />)}</div>
                <span className="truncate font-mono text-[11px] text-cinza">{enderecoExemplo(nomeMostrado)}</span>
              </div>
              <Quadro largura={1200} altura={860}><SitePrevia dados={dados} /></Quadro>
            </div>
            <div className="mx-auto max-w-[320px] overflow-hidden rounded-[2rem] border-[7px] border-[#050505] bg-[#050505] ring-1 md:shadow-[0_30px_60px_-10px_rgba(0,0,0,0.8)] ring-papel/20 md:absolute md:bottom-0 md:right-0 md:w-[25%]">
              <div className="overflow-hidden rounded-[1.6rem]"><Quadro largura={390} altura={800}><SitePrevia dados={dados} /></Quadro></div>
            </div>
          </div>

          <div className="min-w-0 self-start">
            <div className="flex flex-col gap-3">
              <a href={linkWhatsApp(mensagemPrevia(dados, link))} onClick={conferirNome} target="_blank" rel="noopener noreferrer" className="bg-brasa px-6 py-4 text-center font-semibold text-tinta transition-colors hover:bg-papel">
                Enviar minha prévia no WhatsApp
              </a>
              <a href={caminho} target="_blank" className="border border-linha px-6 py-3 text-center font-semibold transition-colors hover:border-brasa hover:text-brasa">Abrir em tela cheia</a>
              <a href="#orcamento" onClick={irParaFormulario} className="self-center border-b border-cinza py-1 text-sm transition-colors hover:border-brasa hover:text-brasa">Prefiro pedir pelo formulário</a>
            </div>
            <p className="mt-6 text-sm text-cinza">É um ponto de partida. O projeto final é desenhado para você, com os seus textos e fotos.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
