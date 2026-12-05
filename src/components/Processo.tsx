"use client";

import { motion } from "motion/react";
import RotuloSecao from "./RotuloSecao";

const etapas = [
  { t: "Conversa", d: "Entendo seu negócio, seu público e o que o projeto precisa resolver." },
  { t: "Proposta", d: "Você recebe escopo, prazo e valor fechados, sem surpresa no meio do caminho." },
  { t: "Design", d: "Desenho as telas e ajustamos juntos antes de qualquer linha de código." },
  { t: "Código", d: "Desenvolvo com prévias online para você acompanhar e testar no celular." },
  { t: "Entrega", d: "Publico, configuro domínio e fico de suporte nos primeiros 30 dias." },
];

// Lista simples: uma coluna no celular e cinco no computador, sem travar a rolagem.
export default function Processo() {
  return (
    <section id="processo" className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-32">
      <RotuloSecao numero="05" nome="Processo" />
      <h2 className="font-display mt-4 text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-tight">Como trabalhamos</h2>

      <ol className="mt-12 grid gap-px md:grid-cols-5 md:gap-6">
        {etapas.map((e, i) => (
          <motion.li
            key={e.t}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="flex gap-5 border-t border-linha py-6 md:flex-col md:gap-4"
          >
            <span className="font-display texto-vazado text-5xl font-bold text-brasa">0{i + 1}</span>
            <div>
              <h3 className="font-display text-2xl font-semibold">{e.t}</h3>
              <p className="mt-1 text-papel/75">{e.d}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
