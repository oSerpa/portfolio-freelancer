"use client";

import { useEffect, useRef, useState } from "react";

// Mostra o conteúdo como se a tela tivesse `largura` pixels, reduzido para caber no espaço que existe.
export default function Quadro({ largura, altura, children }: { largura: number; altura: number; children: React.ReactNode }) {
  const area = useRef<HTMLDivElement>(null);
  const [escala, setEscala] = useState(0);

  useEffect(() => {
    const el = area.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setEscala(el.clientWidth / largura));
    ro.observe(el);
    return () => ro.disconnect();
  }, [largura]);

  return (
    <div ref={area} className="relative w-full overflow-hidden" style={{ aspectRatio: `${largura} / ${altura}` }}>
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: largura, transform: `scale(${escala})` }}>{children}</div>
    </div>
  );
}
