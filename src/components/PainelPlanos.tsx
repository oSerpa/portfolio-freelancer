"use client";

import { motion } from "motion/react";
import { planos } from "@/data/conteudo";

// Painel do topo: mostra para o cliente o que dá para fazer, a partir de quanto e em quanto tempo.
function pedir(tipo: string) {
  window.dispatchEvent(new CustomEvent("escolher-tipo", { detail: tipo }));
}

export default function PainelPlanos() {
  return (
    <div className="border border-linha bg-tinta-2/80 shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)] backdrop-blur">
      <div className="flex items-center justify-between gap-4 border-b border-linha px-5 py-3">
        <span className="rotulo text-cinza">O que eu faço</span>
        <span className="rotulo text-cinza/60">valores a partir de</span>
      </div>
      <ul>
        {planos.map((p, i) => (
          <motion.li
            key={p.titulo}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4 + i * 0.12, duration: 0.6 }}
            className="border-b border-linha last:border-b-0"
          >
            <a
              href="#orcamento"
              onClick={() => pedir(p.tipo)}
              className="group grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-5 transition-colors hover:bg-brasa/5"
            >
              <div className="min-w-0">
                <p className="font-display text-xl font-semibold transition-colors md:text-2xl group-hover:text-brasa">{p.titulo}</p>
                <p className="mt-1 text-sm text-papel/60">{p.inclusos.slice(0, 2).join(" · ")}</p>
              </div>
              <div className="text-right">
                <p className="font-display text-xl font-semibold tracking-tight md:text-2xl">{p.preco}</p>
                <p className="rotulo mt-1 whitespace-nowrap text-cinza">em média {p.prazo}</p>
              </div>
            </a>
          </motion.li>
        ))}
      </ul>
      <a href="#precos" className="rotulo flex items-center justify-between gap-4 border-t border-linha px-5 py-3 text-papel transition hover:text-brasa">
        <span>Ver o que está incluso e formas de pagamento</span>
        <span>→</span>
      </a>
    </div>
  );
}
