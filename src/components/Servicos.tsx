"use client";

import TextoRevelado from "./fx/TextoRevelado";
import Revelar from "./fx/Revelar";
import { servicos } from "@/data/conteudo";
import RotuloSecao from "./RotuloSecao";

export default function Servicos() {
  return (
    <section id="servicos" className="bg-papel text-tinta">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-8 md:py-36">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <RotuloSecao numero="01" nome="Serviços" claro />
          <TextoRevelado
            className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-tight"
            linhas={[{ texto: "Do rascunho ao ar," }, { texto: "sem enrolação." }]}
          />
        </div>

        <ul className="mt-20 border-t border-tinta">
          {servicos.map((s, i) => (
            <li key={s.titulo} className="grid gap-6 border-b border-tinta py-8 md:grid-cols-[2.5rem_1fr_1fr_1fr] md:items-start md:py-10">
              <span className="rotulo pt-2">0{i + 1}</span>
              <h3 className="font-display text-[clamp(1.75rem,4vw,3.25rem)] font-semibold leading-none tracking-tight">{s.titulo}</h3>
              <p className="max-w-md text-lg text-tinta/75">{s.texto}</p>
              <ul className="rotulo space-y-2 text-tinta/80">
                {s.itens.map((it) => <li key={it}>→ {it}</li>)}
              </ul>
            </li>
          ))}
        </ul>

        <Revelar className="mt-16 grid gap-px bg-tinta/15 sm:grid-cols-3">
          {[
            ["Design próprio", "Nada de tema pronto. Cada layout nasce para a sua marca."],
            ["Rápido no celular", "Código leve e otimizado, pensado primeiro para a tela pequena."],
            ["Você no controle", "Acompanha cada etapa e recebe o código e os acessos no final."],
          ].map(([t, d]) => (
            <div key={t} className="bg-papel p-6">
              <p className="font-display text-xl font-semibold">{t}</p>
              <p className="mt-2 text-tinta/75">{d}</p>
            </div>
          ))}
        </Revelar>
      </div>
    </section>
  );
}
