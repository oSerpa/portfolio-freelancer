// Ramos da prévia personalizada. Os textos servem para qualquer negócio do ramo, sem inventar números ou prêmios.
export type Ramo = {
  id: string;
  nome: string;
  estilo: "cartaz" | "suave" | "editorial";
  fonte: "grossa" | "serifa" | "redonda";
  exemplo: string; // nome mostrado enquanto a pessoa não digita o dela
  cor: string; // cor sugerida ao escolher o ramo
  chamada: string;
  botao: string;
  tituloServicos: string;
  servicos: [string, string][];
};

export const ramos: Ramo[] = [
  {
    id: "beleza", nome: "Salão e estética", estilo: "suave", fonte: "serifa", exemplo: "Studio Bella", cor: "b4536a",
    chamada: "Cabelo, pele e unhas com hora marcada e atenção de verdade.", botao: "Agendar horário", tituloServicos: "O que fazemos",
    servicos: [["Cabelo", "Corte, cor e tratamento para o seu tipo de fio."], ["Pele", "Limpeza e cuidados faciais para a sua rotina."], ["Unhas", "Manicure, pedicure e alongamento."]],
  },
  {
    id: "barbearia", nome: "Barbearia", estilo: "cartaz", fonte: "grossa", exemplo: "Barbearia do Zé", cor: "c8332b",
    chamada: "Corte e barba bem feitos, sem fila e com hora marcada.", botao: "Marcar corte", tituloServicos: "Escolha o serviço",
    servicos: [["Corte", "Máquina, tesoura ou os dois."], ["Barba", "Toalha quente e acabamento na navalha."], ["Combo", "Corte e barba no mesmo horário."]],
  },
  {
    id: "restaurante", nome: "Restaurante", estilo: "editorial", fonte: "serifa", exemplo: "Cantina da Praça", cor: "a63d1f",
    chamada: "Comida feita na hora, para comer aqui ou pedir de casa.", botao: "Ver cardápio", tituloServicos: "Como você prefere?",
    servicos: [["No salão", "Reserve a mesa e chegue com lugar garantido."], ["Para levar", "Peça antes e só passe para buscar."], ["Eventos", "Aniversários e encontros de empresa."]],
  },
  {
    id: "saude", nome: "Clínica e saúde", estilo: "suave", fonte: "redonda", exemplo: "Clínica Vida", cor: "0f7c80",
    chamada: "Consultas com hora marcada, escuta e explicação clara.", botao: "Marcar consulta", tituloServicos: "Como podemos ajudar",
    servicos: [["Consultas", "Atendimento presencial com hora marcada."], ["Exames", "Orientação do preparo até o resultado."], ["Retorno", "Acompanhamento depois da consulta."]],
  },
  {
    id: "loja", nome: "Loja", estilo: "editorial", fonte: "grossa", exemplo: "Loja Aurora", cor: "5b3fd1",
    chamada: "Escolha pelo site, tire dúvidas pelo WhatsApp e receba em casa.", botao: "Ver produtos", tituloServicos: "Comece por aqui",
    servicos: [["Novidades", "O que acabou de chegar na loja."], ["Mais pedidos", "Os produtos que mais saem."], ["Presentes", "Ideias prontas para cada ocasião."]],
  },
  {
    id: "academia", nome: "Academia", estilo: "cartaz", fonte: "grossa", exemplo: "Pulso Academia", cor: "c6f135",
    chamada: "Treino com acompanhamento, do primeiro dia ao próximo recorde.", botao: "Agendar aula teste", tituloServicos: "Treine do seu jeito",
    servicos: [["Musculação", "Ficha montada para o seu objetivo."], ["Aulas em grupo", "Horários de manhã, tarde e noite."], ["Personal", "Acompanhamento individual."]],
  },
  {
    id: "escritorio", nome: "Advocacia e consultoria", estilo: "editorial", fonte: "serifa", exemplo: "Rocha & Lima", cor: "1f3a5f",
    chamada: "Orientação clara para você decidir com segurança.", botao: "Falar com a equipe", tituloServicos: "Áreas de atuação",
    servicos: [["Empresas", "Contratos, sociedade e rotina do negócio."], ["Família", "Conversa cuidadosa em momentos difíceis."], ["Trabalho", "Orientação para os dois lados da relação."]],
  },
  {
    id: "pet", nome: "Pet shop", estilo: "suave", fonte: "redonda", exemplo: "Amigo Pet", cor: "e07a1f",
    chamada: "Banho, tosa e tudo o que o seu bicho precisa em um lugar só.", botao: "Agendar banho", tituloServicos: "Cuidado completo",
    servicos: [["Banho e tosa", "Para cada porte e tipo de pelo."], ["Veterinário", "Consultas e vacinas com hora marcada."], ["Loja", "Ração, brinquedos e acessórios."]],
  },
  {
    id: "oficina", nome: "Oficina mecânica", estilo: "cartaz", fonte: "grossa", exemplo: "Auto Center Silva", cor: "f2b705",
    chamada: "Orçamento explicado peça por peça antes de mexer no carro.", botao: "Pedir orçamento", tituloServicos: "O que resolvemos",
    servicos: [["Revisão", "Troca de óleo, filtros e conferência geral."], ["Freios e suspensão", "Diagnóstico e troca de peças."], ["Elétrica", "Bateria, partida e injeção."]],
  },
  {
    id: "outro", nome: "Outro ramo", estilo: "editorial", fonte: "grossa", exemplo: "Seu Negócio", cor: "1f7a4d",
    chamada: "Conte o que você precisa e receba uma resposta direta.", botao: "Pedir orçamento", tituloServicos: "Como trabalhamos",
    servicos: [["Atendimento", "Você fala com quem faz o serviço."], ["Orçamento", "Valor e prazo combinados antes de começar."], ["Entrega", "Tudo conferido junto com você."]],
  },
];

export const coresPrevia: [string, string][] = [
  ["Vermelho", "c8332b"], ["Laranja", "e07a1f"], ["Amarelo", "f2b705"], ["Verde", "1f7a4d"],
  ["Azul", "1d5fd1"], ["Roxo", "5b3fd1"], ["Rosa", "b4536a"], ["Preto", "1c1c1c"],
];
