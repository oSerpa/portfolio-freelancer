"use client";

import Revelar from "./fx/Revelar";
import RotuloSecao from "./RotuloSecao";
import { planos, formasPagamento, posEntrega, planoMensal } from "@/data/conteudo";

// Avisa o formulário de orçamento qual tipo de projeto deixar marcado.
function pedir(tipo: string) {
  window.dispatchEvent(new CustomEvent("escolher-tipo", { detail: tipo }));
}

export default function Precos() {
  return (
    <section id="precos" className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
        <RotuloSecao numero="03" nome="Preços" />
        <div>
          <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-tight">Quanto custa e quanto demora</h2>
          <p className="mt-4 max-w-xl text-papel/65">Valores iniciais para você ter uma ideia antes de conversar. O preço final sai depois de entender o que o projeto precisa.</p>
        </div>
      </div>

      <Revelar className="mt-16 grid gap-6 md:grid-cols-3">
        {planos.map((p) => (
          <div key={p.titulo} className={`relative flex flex-col border p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:-translate-y-1 ${p.destaque ? "border-brasa bg-brasa text-tinta shadow-[0_24px_60px_-20px_rgba(255,77,28,0.45)]" : "border-linha bg-tinta-2"}`}>
            {p.destaque && <span className="rotulo absolute right-6 top-6 border border-tinta px-2 py-1">Mais pedido</span>}
            <p className="font-display text-2xl font-semibold">{p.titulo}</p>
            <p className={`rotulo mt-6 ${p.destaque ? "text-tinta/70" : "text-cinza"}`}>a partir de</p>
            <p className="font-display mt-1 text-5xl font-semibold tracking-tight">{p.preco}</p>
            <p className={`mt-3 ${p.destaque ? "text-tinta/80" : "text-papel/70"}`}>Prazo médio: <strong>{p.prazo}</strong></p>
            <ul className={`rotulo mt-8 flex-1 space-y-2 border-t pt-6 ${p.destaque ? "border-tinta/30" : "border-linha text-papel/80"}`}>
              {p.inclusos.map((it) => <li key={it}>→ {it}</li>)}
            </ul>
            <a
              href="#orcamento"
              onClick={() => pedir(p.tipo)}
              className={`mt-8 inline-flex justify-center px-6 py-3 font-semibold transition-colors ${p.destaque ? "bg-tinta text-papel hover:bg-tinta/85" : "border border-linha hover:border-brasa hover:text-brasa"}`}
            >
              Pedir orçamento →
            </a>
          </div>
        ))}
      </Revelar>

      <p className="mt-6 text-sm text-cinza">* Prazos e valores podem mudar de acordo com o serviço. Tudo fica definido na proposta antes de começar.</p>

      <Revelar className="mt-16 border-t border-linha pt-10">
        <p className="rotulo mb-6 text-cinza">Formas de pagamento</p>
        <div className="grid gap-6 sm:grid-cols-3">
          {formasPagamento.map(([t, d]) => (
            <div key={t} className="border border-linha bg-tinta-2 p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
              <p className="font-display text-xl font-semibold">{t}</p>
              <p className="mt-2 text-papel/65">{d}</p>
            </div>
          ))}
        </div>
      </Revelar>
      <Revelar className="mt-16 border-t border-linha pt-10">
        <p className="rotulo mb-6 text-cinza">Depois da entrega</p>
        <div className="grid gap-6 md:grid-cols-3">
          {posEntrega.map(([t, d]) => (
            <div key={t} className="border border-linha bg-tinta-2 p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
              <p className="font-display text-xl font-semibold">{t}</p>
              <p className="mt-2 text-papel/65">{d}</p>
            </div>
          ))}
          <div className="flex flex-col border border-brasa bg-tinta-2 p-6 shadow-[0_24px_60px_-20px_rgba(255,77,28,0.35)]">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="font-display text-xl font-semibold">{planoMensal.titulo}</p>
              <p className="font-display text-2xl font-semibold whitespace-nowrap text-brasa">{planoMensal.preco}<span className="text-sm text-cinza">/mês</span></p>
            </div>
            <p className="mt-2 text-papel/65">{planoMensal.texto}</p>
            <ul className="rotulo mt-4 space-y-2 text-papel/80">
              {planoMensal.inclusos.map((it) => <li key={it}>→ {it}</li>)}
            </ul>
          </div>
        </div>
      </Revelar>
    </section>
  );
}
