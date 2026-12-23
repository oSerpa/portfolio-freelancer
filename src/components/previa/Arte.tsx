import type { paleta } from "@/lib/previa";

type Cores = ReturnType<typeof paleta>;

// Ilustração geométrica de cada ramo, desenhada só com a cor escolhida e as variações dela.
const desenhos: Record<string, (c: Cores) => React.ReactNode> = {
  beleza: (c) => (
    <g>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <ellipse key={a} cx="200" cy="130" rx="46" ry="92" fill={a % 90 ? c.cor : c.medio} opacity=".9" transform={`rotate(${a} 200 230)`} />)}
      <circle cx="200" cy="230" r="44" fill={c.fundo} />
      <path d="M200 322V500" stroke={c.fundo} strokeWidth="8" />
      <path d="M200 440c50-10 78-40 84-84-48 4-78 34-84 84Z" fill={c.fundo} />
    </g>
  ),
  barbearia: (c) => (
    <g>
      <rect x="140" y="110" width="120" height="270" fill="#fff" />
      {[0, 1, 2].map((i) => <path key={i} d={`M140 ${166 + i * 90}L260 ${94 + i * 90}v42L140 ${208 + i * 90}Z`} fill={i % 2 ? c.fundo : c.cor} />)}
      <path d="M233 380 260 364v16Z" fill={c.fundo} />
      <rect x="118" y="84" width="164" height="30" fill={c.fundo} /><rect x="118" y="376" width="164" height="30" fill={c.fundo} />
      <circle cx="200" cy="52" r="36" fill={c.fundo} /><path d="M150 406h100l-18 44h-64Z" fill={c.fundo} />
    </g>
  ),
  restaurante: (c) => (
    <g>
      <circle cx="200" cy="250" r="138" fill="#fff" /><circle cx="200" cy="250" r="100" fill={c.claro} />
      <path d="M130 262a70 70 0 0 1 140 0Z" fill={c.cor} /><path d="M130 262a70 70 0 0 0 140 0Z" fill={c.fundo} />
      <circle cx="176" cy="232" r="9" fill="#fff" /><circle cx="206" cy="218" r="9" fill="#fff" /><circle cx="228" cy="242" r="9" fill="#fff" />
      <path d="M22 130v70c0 16 8 24 16 27v153h12V227c8-3 16-11 16-27v-70h-9v64h-8v-64h-10v64h-8v-64Z" fill={c.fundo} />
      <path d="M352 130c26 24 30 82 14 122v128h-14Z" fill={c.fundo} />
    </g>
  ),
  saude: (c) => (
    <g>
      <circle cx="200" cy="240" r="160" fill={c.medio} />
      <path d="M155 110h90v85h85v90h-85v85h-90v-85H70v-90h85Z" fill={c.cor} />
      <path d="M40 240h92l24-54 40 112 30-76 14 18h120" fill="none" stroke="#fff" strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" />
    </g>
  ),
  loja: (c) => (
    <g>
      <circle cx="270" cy="150" r="110" fill={c.medio} />
      <path d="M80 190h240l26 250H54Z" fill={c.cor} /><path d="M200 190h120l26 250H200Z" fill={c.fundo} opacity=".28" />
      <path d="M140 230v-60a60 60 0 0 1 120 0v60" fill="none" stroke={c.fundo} strokeWidth="14" strokeLinecap="round" />
    </g>
  ),
  academia: (c) => (
    <g transform="rotate(-32 200 240)">
      <rect x="20" y="226" width="360" height="28" fill={c.fundo} />
      <rect x="66" y="130" width="46" height="220" rx="10" fill={c.cor} /><rect x="288" y="130" width="46" height="220" rx="10" fill={c.cor} />
      <rect x="28" y="168" width="34" height="144" rx="8" fill="#fff" /><rect x="338" y="168" width="34" height="144" rx="8" fill="#fff" />
    </g>
  ),
  escritorio: (c) => (
    <g>
      <circle cx="200" cy="150" r="104" fill={c.medio} />
      <path d="M50 190 200 100l150 90v22H50Z" fill={c.cor} />
      {[82, 154, 226, 298].map((x) => <rect key={x} x={x - 6} y="226" width="32" height="170" fill={c.cor} />)}
      <rect x="50" y="408" width="300" height="24" fill={c.fundo} /><rect x="26" y="438" width="348" height="24" fill={c.fundo} />
    </g>
  ),
  pet: (c) => (
    <g>
      <circle cx="200" cy="250" r="170" fill={c.medio} />
      <path d="M200 246c58 0 104 54 104 98 0 38-40 42-104 42S96 382 96 344c0-44 46-98 104-98Z" fill={c.cor} />
      <ellipse cx="92" cy="232" rx="32" ry="44" fill={c.cor} transform="rotate(-24 92 232)" /><ellipse cx="308" cy="232" rx="32" ry="44" fill={c.cor} transform="rotate(24 308 232)" />
      <ellipse cx="156" cy="164" rx="34" ry="50" fill={c.cor} /><ellipse cx="244" cy="164" rx="34" ry="50" fill={c.cor} />
    </g>
  ),
  oficina: (c) => (
    <g>
      {[0, 45, 90, 135].map((a) => <rect key={a} x="168" y="70" width="64" height="340" rx="8" fill={c.fundo} transform={`rotate(${a} 200 240)`} />)}
      <circle cx="200" cy="240" r="130" fill={c.fundo} /><circle cx="200" cy="240" r="84" fill={c.cor} />
      <path d="M200 182l50 29v58l-50 29-50-29v-58Z" fill="#fff" />
    </g>
  ),
  outro: (c) => (
    <g>
      <rect x="62" y="200" width="276" height="250" fill={c.medio} />
      <path d="M62 110h276l34 90H28Z" fill={c.cor} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${28 + i * 68.8} 200h68.8a34.4 34.4 0 0 1-68.8 0Z`} fill={i % 2 ? "#fff" : c.cor} />)}
      <rect x="92" y="268" width="122" height="110" fill="#fff" /><rect x="240" y="268" width="70" height="182" fill={c.fundo} />
    </g>
  ),
};

export default function Arte({ ramo, cores, className, tamanho = [400, 480] }: { ramo: string; cores: Cores; className?: string; tamanho?: [number, number] }) {
  return <svg viewBox="0 0 400 480" width={tamanho[0]} height={tamanho[1]} className={className} aria-hidden>{desenhos[ramo]?.(cores)}</svg>;
}
