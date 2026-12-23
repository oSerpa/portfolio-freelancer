import { ImageResponse } from "next/og";
import Arte from "@/components/previa/Arte";
import { site } from "@/data/site";
import { buscarRamo, lerPrevia, paleta } from "@/lib/previa";

// Imagem que o WhatsApp mostra junto com o link da prévia.
export function GET(req: Request) {
  const dados = lerPrevia(Object.fromEntries(new URL(req.url).searchParams));
  const ramo = buscarRamo(dados.ramo);
  const nome = dados.nome || ramo.exemplo;
  const c = paleta(dados.cor);
  const palavra = Math.max(...nome.split(" ").map((p) => p.length));

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: c.cor, color: c.sobre }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 740, padding: 60 }}>
          <div style={{ display: "flex", fontSize: 28 }}>{`Prévia feita em ${site.marca}`}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: Math.min(110, 620 / (palavra * 0.62), 1700 / (nome.length * 0.6)), lineHeight: 1, letterSpacing: "-0.03em" }}>{nome}</div>
            <div style={{ display: "flex", marginTop: 28, fontSize: 32, lineHeight: 1.35 }}>{ramo.chamada}</div>
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center", background: c.medio }}>
          {Arte({ ramo: ramo.id, cores: c, tamanho: [430, 516] })}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
