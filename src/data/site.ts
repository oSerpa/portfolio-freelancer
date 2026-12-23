// Dados de contato e informações gerais do site. Edite aqui.
export const site = {
  nome: "Serpa",
  marca: "serpa.dev",
  titulo: "Sites, apps e landing pages sob medida",
  descricao:
    "Para clínicas, lojas, restaurantes e quem presta serviço. Faço do zero a sua página, site ou app, com botão de WhatsApp e formulário para o cliente chegar até você. E você fala direto comigo, do orçamento à entrega.",
  cidade: "Brasília",
  email: "felipeserpadesouza93@gmail.com",
  whatsapp: "5561920021863",
  whatsappExibicao: "(61) 92002-1863",
  github: "https://github.com/oSerpa",
};

export function linkWhatsApp(mensagem = "Olá, Serpa! Vim pelo seu site e quero um orçamento.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export const navegacao = [
  { href: "#servicos", label: "Serviços" },
  { href: "#previa", label: "Prévia" },
  { href: "#modelos", label: "Modelos" },
  { href: "#precos", label: "Preços" },
  { href: "#laboratorio", label: "Na prática" },
  { href: "#processo", label: "Processo" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "#orcamento", label: "Orçamento" },
];
