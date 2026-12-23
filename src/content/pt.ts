import type { Content } from './en';

export const pt: Content = {
  meta: {
    title: 'Jonas Jiunchetti, desenvolvedor full stack',
  },
  nav: {
    label: 'Seções',
    skip: 'Ir para o conteúdo',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    languageLabel: 'Idioma',
    work: 'Trabalhos',
    projects: 'Projetos',
    services: 'Serviços',
    experience: 'Experiência',
    contact: 'Contato',
  },
  introduction: {
    role: 'Desenvolvedor full stack',
    photoAlt: 'Retrato de Jonas Jiunchetti',
    rotatingPrefix: 'Eu construo',
    rotating: [
      'gateways de pagamento',
      'fluxos de agendamento',
      'back-offices',
      'dashboards',
      'assistentes de IA',
    ],
    pause: 'Pausar a troca de palavras',
    play: 'Retomar a troca de palavras',
    text: 'Construo produtos web, da primeira conversa com o cliente ao código testado em produção. Meu foco é backend com PHP/Laravel, com React e TypeScript no front, e também crio aplicações de IA com Python e RAG. Antes do software, passei cerca de três anos em supply chain, por isso começo pelo problema do negócio.',
    seeWork: 'Ver meus trabalhos',
    contact: 'Entrar em contato',
  },
  privateWork: {
    title: 'Entregas para empresas',
    note: 'Uma plataforma de telemedicina, desenvolvida em equipe. O código é privado, então aqui está apenas o que foi entregue.',
    listLabel: 'Entregas',
    resultLabel: 'Resultado',
    items: {
      payments: {
        name: 'Gateway de pagamento',
        built:
          'Checkout com cartão e Pix, além de links de pagamento com validade. Mercado Pago, InfinitePay e Vindi integrados atrás de uma interface única.',
        result:
          'O cliente final paga por um link, sem fazer login, e o provedor pode mudar sem reescrever as regras do checkout.',
      },
      appointments: {
        name: 'Fluxo de agendamento',
        built:
          'Agendamento com disponibilidade em tempo real, fila para pedidos sem horário marcado e um fluxo de status da marcação à conclusão.',
        result: 'Os agendamentos encerram ou expiram sozinhos.',
      },
      backOffice: {
        name: 'Back office',
        built:
          'Painel administrativo para agendas, filas de pedidos, preços e repasses, com permissões por perfil.',
        result:
          'A equipe ajusta agendas, preços e repasses por conta própria, e pedidos já pagos mantêm o preço original.',
      },
      reports: {
        name: 'Relatórios e análises',
        built:
          'Dashboard de volume e receita com filtros por período e categoria, além de exportação em CSV e PDF.',
        result: 'A gestão vê volume, receita e ticket médio em um só lugar.',
      },
      notifications: {
        name: 'Notificações e lembretes',
        built: 'Lembretes programados antes e no início de cada agendamento.',
        result:
          'Os lembretes acompanham toda mudança de horário ou status, e os que travam são recuperados automaticamente.',
      },
      documents: {
        name: 'Documentos com assinatura digital',
        built: 'Documentos em PDF com assinatura digital e verificação por QR Code.',
        result:
          'Qualquer pessoa pode conferir a autenticidade, e cada edição é assinada de novo e registrada.',
      },
    },
  },
  projects: {
    title: 'Projetos com código aberto',
    note: 'Os dois são públicos. Dá para ler o código, os testes e as decisões por trás deles.',
    code: 'Ver o código',
    live: 'Abrir o app',
    technologies: 'Tecnologias',
    illustration: 'Ilustração com dados de exemplo',
    items: {
      biBuilder: {
        name: 'BI Builder',
        problem:
          'Pergunte sobre seus dados em linguagem natural e receba SQL, gráfico e dashboard.',
        built:
          'O SQL escrito pela IA é validado antes de rodar: somente leitura e com limite de linhas.',
        drawingAlt:
          'A pergunta “Qual é a receita total por tipo de produto?” vira uma consulta SQL e um gráfico de barras com três tipos de produto.',
      },
      docRag: {
        name: 'DocRAG',
        problem: 'Converse com os documentos da empresa.',
        built:
          'As respostas chegam em tempo real com citações numeradas, ou avisam que nada foi encontrado.',
        drawingAlt:
          'Uma pergunta sobre o prazo de reembolso recebe uma resposta com duas citações numeradas, cada uma apontando para a página de um documento.',
      },
    },
  },
  drawings: {
    ask: 'Qual é a receita total por tipo de produto?',
    validated: 'Somente leitura, validado',
    chartTitle: 'Receita total por tipo de produto',
    docQuestion: 'Qual é o prazo para o cliente pedir reembolso?',
    docAnswerStart: 'Até 30 dias após a entrega',
    docAnswerEnd: ', desde que o produto não tenha sido usado',
    docSources: 'Fontes',
    docSourceOne: 'politica-de-reembolso.pdf, página 2',
    docSourceTwo: 'termos-de-venda.pdf, página 7',
  },
  services: {
    title: 'O que posso construir para a sua empresa',
    items: [
      'Pagamentos online',
      'Fluxos de agendamento',
      'Back-offices',
      'Relatórios e dashboards',
      'Notificações automáticas',
      'Assistentes de IA que respondem com base nos seus documentos ou dados',
    ],
    invitation: 'Me conte como o processo funciona hoje e começamos por aí.',
    contact: 'Começar uma conversa',
  },
  experience: {
    title: 'Experiência e habilidades',
    workTitle: 'Trabalho',
    jobs: [
      {
        role: 'Desenvolvedor Full Stack Júnior',
        company: 'Contínuo Tecnologia',
        period: 'jun 2026 – atual',
      },
      {
        role: 'Analista e depois Coordenador de Supply Chain',
        company: 'GT-Oil Lubrificantes',
        period: 'jan 2024 – mai 2026',
      },
      {
        role: 'Analista de Compras',
        company: 'GT-Oil Lubrificantes',
        period: 'nov 2022 – mar 2023',
      },
    ],
    skillsTitle: 'Habilidades',
    skills: [
      { area: 'Backend', items: 'PHP/Laravel, Python/FastAPI, Java/Spring Boot, APIs REST' },
      { area: 'Frontend', items: 'React, TypeScript' },
      { area: 'Dados', items: 'PostgreSQL, MySQL, Redis' },
      { area: 'IA', items: 'RAG, embeddings, LangGraph, Claude Code, Spec-Driven Development' },
      { area: 'Infraestrutura', items: 'Docker, Linux, Git, GitHub Actions' },
    ],
    educationTitle: 'Formação e cursos',
    education: [
      {
        name: 'Building Agentic AI Applications with LLMs',
        place: 'NVIDIA DLI',
        period: 'nov 2026',
      },
      { name: 'Imersão IA for Devs', place: 'Full Cycle', period: 'set 2026' },
      { name: 'Java Backend', place: 'Santander Bootcamp, DIO', period: 'out 2023' },
      { name: 'Java Spring Profissional', place: 'DevSuperior', period: 'mai 2023' },
      {
        name: 'Bacharelado em Tecnologia da Informação (trancado)',
        place: 'UNIVESP',
        period: 'jul 2023 – mar 2024',
      },
      { name: 'Bacharelado em Química', place: 'UFF', period: '2015 – 2021' },
    ],
    languagesTitle: 'Idiomas',
    languages: 'Português (nativo) e inglês (avançado)',
    downloadCv: 'Baixar CV (PDF)',
  },
  contact: {
    title: 'Vamos conversar',
    text: 'Para uma vaga, um projeto ou uma dúvida sobre o código. Respondo por email e pelo LinkedIn.',
    copy: 'Copiar email',
    copied: 'Email copiado',
    copyFailed: 'Não foi possível copiar. Selecione o endereço acima.',
    newTab: 'abre em uma nova aba',
  },
};
