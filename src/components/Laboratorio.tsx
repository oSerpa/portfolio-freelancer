"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import TextoRevelado from "./fx/TextoRevelado";
import RotuloSecao from "./RotuloSecao";
import BotaoWhatsApp from "./lab/BotaoWhatsApp";
import FormularioInteligente from "./lab/FormularioInteligente";

const abas = ["No celular", "Botão de WhatsApp", "Formulário"] as const;
type Aba = (typeof abas)[number];

/* ---------- No celular: arraste para ver o mesmo site no celular, tablet e computador ---------- */
function Responsivo() {
  // A largura é virtual, em pixels (de celular a desktop). Quando a tela é menor que essa largura,
  // a prévia é reduzida em escala, então no celular dá para ver o layout de desktop inteiro.
  const [largura, setLargura] = useState(1200);
  const area = useRef<HTMLDivElement>(null);
  const pagina = useRef<HTMLDivElement>(null);
  const [disponivel, setDisponivel] = useState(1200);
  const [altura, setAltura] = useState(0);

  useEffect(() => {
    const ro = new ResizeObserver(() => {
      if (area.current) setDisponivel(area.current.clientWidth);
      if (pagina.current) setAltura(pagina.current.offsetHeight);
    });
    if (area.current) ro.observe(area.current);
    if (pagina.current) ro.observe(pagina.current);
    return () => ro.disconnect();
  }, []);

  const escala = Math.min(1, disponivel / largura);
  const tipo = largura < 640 ? "celular" : largura < 1024 ? "tablet" : "computador";

  return (
    <div>
      <div className="mb-4 flex items-center gap-4">
        <span className="rotulo text-cinza">Arraste</span>
        <input type="range" min={340} max={1200} step={10} value={largura} onChange={(e) => setLargura(+e.target.value)} className="min-w-0 flex-1 accent-[var(--color-brasa)]" aria-label="Tamanho da tela" />
        <span className="rotulo w-28 text-right text-brasa">{tipo}</span>
      </div>
      <div className="border border-dashed border-linha bg-tinta p-3">
        <div ref={area} className="relative overflow-hidden" style={{ height: altura * escala }}>
          <div className="absolute left-1/2 top-0 origin-top" style={{ width: largura, transform: `translateX(-50%) scale(${escala})` }}>
            <div ref={pagina} className="@container w-full overflow-hidden bg-papel text-tinta">
          <div className="flex items-center justify-between border-b border-tinta/10 px-4 py-3">
            <span className="font-display font-bold">Aurora Café</span>
            <span className="hidden gap-4 text-xs @lg:flex"><span>Cardápio</span><span>Sobre</span><span>Contato</span></span>
            <span className="text-lg @lg:hidden">☰</span>
          </div>
          <div className="grid gap-4 p-4 @2xl:grid-cols-2 @2xl:items-center @2xl:p-8">
            <div>
              <h4 className="font-display text-2xl font-bold leading-tight @2xl:text-4xl">Café especial torrado toda semana</h4>
              <p className="mt-2 text-sm text-tinta/75">Grãos selecionados direto do produtor.</p>
              <span className="mt-4 inline-block bg-brasa px-4 py-2 text-sm font-semibold">Pedir agora</span>
            </div>
            <div className="aspect-video bg-[linear-gradient(135deg,#7c4a2d,#d9a066)]" />
          </div>
          <div className="grid grid-cols-1 gap-3 px-4 pb-5 @md:grid-cols-2 @3xl:grid-cols-4 @2xl:px-8">
            {["Espresso", "Coado", "Latte", "Cold brew"].map((c) => (
              <div key={c} className="border border-tinta/10 p-3 text-sm"><b>{c}</b><div className="text-tinta/50">a partir de R$ 9</div></div>
            ))}
          </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const conteudo: Record<Aba, React.ReactNode> = {
  "No celular": <Responsivo />,
  "Botão de WhatsApp": <BotaoWhatsApp />,
  Formulário: <FormularioInteligente />,
};

export default function Laboratorio() {
  const [aba, setAba] = useState<Aba>("No celular");
  return (
    <section id="laboratorio" className="border-y border-linha bg-tinta-2/40">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-36">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <RotuloSecao numero="04" nome="Na prática" />
          <div>
            <TextoRevelado className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-tight" linhas={[{ texto: "Teste antes" }, { texto: "de contratar.", className: "text-brasa" }]} />
            <p className="mt-6 max-w-xl text-papel/75">Três coisas que todo cliente seu vai usar: o site certinho no celular, um botão que leva direto para o seu WhatsApp e um formulário que não deixa ninguém desistir no meio.</p>
          </div>
        </div>

        <div className="mt-14 flex gap-2 overflow-x-auto [scrollbar-width:none]">
          {abas.map((a, i) => (
            <button key={a} onClick={() => setAba(a)} className={`relative shrink-0 border px-4 py-2.5 text-sm transition-colors ${aba === a ? "border-brasa text-tinta" : "border-linha text-cinza hover:text-papel"}`}>
              {aba === a && <motion.span layoutId="aba-lab" className="absolute inset-0 bg-brasa" transition={{ type: "spring", stiffness: 400, damping: 35 }} />}
              <span className="relative font-mono">0{i + 1} {a}</span>
            </button>
          ))}
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div key={aba} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
              {conteudo[aba]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
