// Conteúdo das seções. Edite os textos à vontade.

export const servicos = [
  {
    titulo: "Landing Pages",
    texto: "Páginas focadas em conversão para lançar um produto, captar contatos ou vender um serviço.",
    itens: ["Entrega rápida", "Foco em conversão", "Integração com WhatsApp e formulários"],
  },
  {
    titulo: "Sites",
    texto: "Sites institucionais e portfólios com várias páginas, fáceis de atualizar e bem posicionados no Google.",
    itens: ["Design responsivo", "SEO básico incluso", "Painel para editar conteúdo"],
  },
  {
    titulo: "Apps",
    texto: "Aplicações web e mobile sob medida: agendamentos, painéis, sistemas internos e muito mais.",
    itens: ["Web e mobile", "Login e banco de dados", "Feito para crescer"],
  },
];

export type Categoria = "Landing Pages" | "Apps" | "Sites";

export type Modelo = {
  nome: string;
  segmento: string;
  descricao: string;
  cor: string; // cor de fundo da prévia enquanto a demo não existe
  href?: string; // link da demonstração (etapa 3)
};

export const modelos: Record<Categoria, Modelo[]> = {
  "Landing Pages": [
    { nome: "Lançamento de curso", segmento: "Educação", descricao: "Página de vendas com aula de amostra, grade de módulos e oferta com contagem regressiva.", cor: "from-violet-500 to-fuchsia-500", href: "/modelos/curso" },
    { nome: "Clínica estética", segmento: "Saúde e beleza", descricao: "Visual elegante com indicação de tratamento pela queixa e agendamento pelo WhatsApp.", cor: "from-rose-400 to-orange-300", href: "/modelos/clinica" },
    { nome: "App de delivery", segmento: "Startup", descricao: "Apresentação de app com celular animado, busca por CEP e cupom.", cor: "from-emerald-400 to-cyan-500", href: "/modelos/delivery" },
    { nome: "Academia", segmento: "Fitness", descricao: "Grade de aulas por dia, planos e calculadora de IMC.", cor: "from-lime-300 to-lime-500", href: "/modelos/academia" },
    { nome: "Lançamento imobiliário", segmento: "Imóveis", descricao: "Plantas interativas e simulador de financiamento.", cor: "from-emerald-700 to-stone-400", href: "/modelos/imobiliario" },
    { nome: "Evento de tecnologia", segmento: "Eventos", descricao: "Palestrantes, agenda por dia e venda de ingressos por lote.", cor: "from-pink-500 to-violet-600", href: "/modelos/evento" },
  ],
  Sites: [
    { nome: "Escritório de advocacia", segmento: "Jurídico", descricao: "Site institucional com áreas de atuação, equipe e blog.", cor: "from-slate-500 to-slate-800", href: "/modelos/advocacia" },
    { nome: "Restaurante", segmento: "Gastronomia", descricao: "Cardápio online, reservas e localização.", cor: "from-amber-400 to-red-500", href: "/modelos/restaurante" },
    { nome: "Portfólio de fotógrafo", segmento: "Criativo", descricao: "Galeria com filtro por categoria e visualização em tela cheia.", cor: "from-zinc-400 to-zinc-700", href: "/modelos/fotografo" },
    { nome: "Escola infantil", segmento: "Educação", descricao: "Turmas por idade, rotina do dia e agendamento de visita.", cor: "from-yellow-300 to-pink-400", href: "/modelos/escola" },
    { nome: "Oficina mecânica", segmento: "Automotivo", descricao: "Acompanhamento pela placa e orçamento por serviço.", cor: "from-zinc-700 to-yellow-400", href: "/modelos/oficina" },
    { nome: "Pet shop", segmento: "Pets", descricao: "Banho e tosa por porte do pet e loja com carrinho.", cor: "from-teal-400 to-orange-400", href: "/modelos/petshop" },
  ],
  Apps: [
    { nome: "Agenda para barbearia", segmento: "Serviços", descricao: "Agendamento online com horários livres e lembretes.", cor: "from-sky-400 to-indigo-600", href: "/modelos/barbearia" },
    { nome: "Controle financeiro", segmento: "Finanças", descricao: "Painel de receitas e despesas com gráficos.", cor: "from-lime-400 to-green-600", href: "/modelos/financas" },
    { nome: "Lista de tarefas da equipe", segmento: "Produtividade", descricao: "Quadro de tarefas em colunas com arrastar e soltar.", cor: "from-yellow-300 to-orange-500", href: "/modelos/tarefas" },
    { nome: "Cardápio digital", segmento: "Restaurantes", descricao: "Pedido pelo QR Code da mesa com sacola e status do preparo.", cor: "from-amber-400 to-neutral-800", href: "/modelos/cardapio" },
    { nome: "Controle de estoque", segmento: "Comércio", descricao: "Entradas, saídas, alertas de reposição e histórico.", cor: "from-indigo-400 to-slate-500", href: "/modelos/estoque" },
    { nome: "Rastreador de hábitos", segmento: "Bem-estar", descricao: "Metas diárias, sequência de dias e estatísticas.", cor: "from-pink-400 to-purple-700", href: "/modelos/habitos" },
  ],
};

// Seção de preços. Os valores são "a partir de" e o prazo é médio.
export const planos = [
  {
    titulo: "Landing Page",
    tipo: "Landing Page",
    preco: "R$ 297,90",
    prazo: "1 semana",
    destaque: true,
    inclusos: ["Página única responsiva", "Botão de WhatsApp e formulário", "Publicação no ar"],
  },
  {
    titulo: "Site",
    tipo: "Site",
    preco: "R$ 349,90",
    prazo: "15 dias",
    destaque: false,
    inclusos: ["Várias páginas", "SEO básico", "Design responsivo", "Publicação no ar"],
  },
  {
    titulo: "App",
    tipo: "App",
    preco: "R$ 649,90",
    prazo: "1 mês",
    destaque: false,
    inclusos: ["Web ou mobile", "Login e banco de dados", "Prévias para testar durante o desenvolvimento"],
  },
];

export const formasPagamento = [
  ["À vista com desconto", "Pagando o valor total de uma vez, você ganha desconto."],
  ["Parcelado no cartão", "Parcele o valor total com as taxas da maquininha."],
  ["50% + 50%", "Metade na entrada e a outra metade na entrega."],
] as const;

// O que acontece depois da entrega.
export const posEntrega = [
  ["Manutenção grátis no 1º mês", "Ajustes e correções sem custo durante o primeiro mês depois da entrega."],
  ["Domínio e hospedagem por 1 ano", "O primeiro ano é por minha conta. Depois, a renovação é anual e o valor já vem informado na proposta, antes de começar."],
] as const;

export const planoMensal = {
  titulo: "Manutenção mensal",
  preco: "R$ 99,90",
  texto: "Opcional. Para ter alguém cuidando do site no dia a dia. Páginas ou funções novas são orçadas à parte.",
  inclusos: ["Troca de textos, fotos e preços", "Correção de erros", "Atualizações e backup do site", "Acompanhamento do site no ar", "Suporte pelo WhatsApp"],
};

// Perguntas frequentes. As respostas usam só o que já está definido nas seções de preços e processo.
export const perguntas = [
  ["Quanto custa um projeto?", "Landing page a partir de R$ 297,90, site a partir de R$ 349,90 e app a partir de R$ 649,90. O valor final sai na proposta, depois de entender o que o projeto precisa."],
  ["Quanto tempo leva para ficar pronto?", "Em média, 1 semana para landing page, 15 dias para site e 1 mês para app. O prazo pode mudar conforme o serviço e fica combinado na proposta antes de começar."],
  ["Quais são as formas de pagamento?", "À vista com desconto, parcelado no cartão com as taxas da maquininha ou 50% na entrada e 50% na entrega."],
  ["Domínio e hospedagem estão inclusos?", "Sim, o primeiro ano é por minha conta. Depois, a renovação é anual e o valor já vem informado na proposta, antes de começar."],
  ["E se eu precisar de ajustes depois da entrega?", "O primeiro mês de manutenção é grátis. Depois, se quiser, pode assinar a manutenção mensal por R$ 99,90, que inclui troca de textos, fotos e preços, correção de erros, atualizações, backup e suporte pelo WhatsApp."],
  ["Consigo acompanhar o projeto enquanto ele é feito?", "Sim. As telas são desenhadas e ajustadas com você antes do código, e durante o desenvolvimento você recebe prévias online para testar no celular."],
  ["O site funciona bem no celular?", "Sim. Todos os projetos são responsivos e se adaptam a celular, tablet e computador."],
] as const;
