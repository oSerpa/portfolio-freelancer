"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import RotuloSecao from "./RotuloSecao";
import Revelar from "./fx/Revelar";
import { perguntas } from "@/data/conteudo";

export default function Faq() {
  const [aberta, setAberta] = useState<number | null>(0);

  return (
    <section id="duvidas" className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-36">
      <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <RotuloSecao numero="06" nome="Dúvidas" />
          <h2 className="font-display mt-6 text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-tight">Perguntas frequentes</h2>
        </div>
        <Revelar className="border-t border-linha">
          {perguntas.map(([p, r], i) => {
            const ativa = aberta === i;
            return (
              <div key={p} className="border-b border-linha">
                <button
                  type="button"
                  onClick={() => setAberta(ativa ? null : i)}
                  aria-expanded={ativa}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className={`font-display text-lg transition-colors group-hover:text-brasa md:text-2xl ${ativa ? "text-brasa" : ""}`}>{p}</span>
                  <span className={`text-2xl leading-none transition-transform duration-300 ${ativa ? "rotate-45 text-brasa" : ""}`} aria-hidden>+</span>
                </button>
                <AnimatePresence initial={false}>
                  {ativa && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 text-papel/75">{r}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Revelar>
      </div>
    </section>
  );
}
