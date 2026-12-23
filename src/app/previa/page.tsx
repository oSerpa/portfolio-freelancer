import type { Metadata } from "next";
import Link from "next/link";
import SitePrevia from "@/components/previa/SitePrevia";
import { linkWhatsApp, site } from "@/data/site";
import { buscarRamo, consultaPrevia, lerPrevia } from "@/lib/previa";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const dados = lerPrevia(await searchParams);
  const title = `Prévia do site: ${dados.nome || buscarRamo(dados.ramo).exemplo} | ${site.marca}`;
  const description = `Prévia de demonstração feita em ${site.marca}.`;
  return {
    title,
    description,
    robots: { index: false }, // cada visitante gera um link, então não faz sentido aparecer no Google
    openGraph: { title, description, images: [{ url: `/previa/imagem?${consultaPrevia(dados)}`, width: 1200, height: 630 }] },
  };
}

export default async function PaginaPrevia({ searchParams }: Props) {
  const dados = lerPrevia(await searchParams);
  const nome = dados.nome || buscarRamo(dados.ramo).exemplo;

  return (
    <>
      <div className="sticky top-0 z-50 flex items-center justify-between gap-3 bg-tinta px-4 py-2 font-mono text-xs text-papel">
        <Link href={`/?${consultaPrevia(dados)}#previa`} className="shrink-0 py-1 hover:text-brasa">← Editar</Link>
        <span className="truncate text-cinza">Prévia<span className="hidden sm:inline"> de demonstração feita em {site.marca}</span></span>
        <a href={linkWhatsApp(`Olá, Serpa! Vi a prévia do site "${nome}" e quero um orçamento.`)} target="_blank" rel="noopener noreferrer" className="shrink-0 bg-brasa px-3 py-1 font-semibold text-tinta">
          Quero esse site
        </a>
      </div>
      <SitePrevia dados={dados} navegavel />
    </>
  );
}
