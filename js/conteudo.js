// Conteúdo editável do site: textos e listas usados pelas páginas e pelo rodapé.
// Os componentes (componentes/) e o js/main.js leem tudo daqui, por window.LUNA.
window.LUNA = (() => {
  const WORDS = ['produto', 'sistema', 'aplicativo', 'chatbot'];

  const SERVICES = [
    { title: 'Desenvolvimento de software', chip: 'Software sob medida',
      desc: 'Sistemas personalizados, plataformas web, aplicativos e portais.',
      items: ['Sistemas personalizados para a sua operação', 'Plataformas web e painéis', 'Aplicativos Android e iOS', 'Portais e áreas do cliente'],
      prazo: '4 a 14 semanas', paraQuem: 'Empresas, startups e projetos sociais' },
    { title: 'Automação de processos', chip: 'Automação',
      desc: 'Automatização de planilhas, relatórios, tarefas repetitivas e processos administrativos.',
      items: ['Planilhas que se atualizam sozinhas', 'Relatórios gerados automaticamente', 'Integração entre sistemas que você já usa', 'Rotinas administrativas sem retrabalho'],
      prazo: '2 a 3 semanas', paraQuem: 'Quem perde horas com trabalho manual' },
    { title: 'Inteligência artificial', chip: 'Inteligência artificial',
      desc: 'Chatbots, assistentes inteligentes, agentes de IA e processamento de documentos.',
      items: ['Chatbots de atendimento', 'Assistentes inteligentes para a equipe', 'Agentes de IA que executam tarefas', 'Leitura e extração de dados de documentos'],
      prazo: '3 a 8 semanas', paraQuem: 'Atendimento, operações e documentos' },
    { title: 'Consultoria tecnológica', chip: 'Consultoria',
      desc: 'Diagnóstico de problemas, levantamento de requisitos e planejamento de soluções digitais.',
      items: ['Diagnóstico de problemas', 'Levantamento de requisitos', 'Planejamento de soluções digitais', 'Escolha das tecnologias certas'],
      prazo: '2 semanas', paraQuem: 'Quem quer planejar antes de investir' }
  ];

  const CASES = [
    { name: '[Nome do projeto]', client: '[Cliente] · Plataforma de agendamento de aulas e pagamentos.', type: 'Software sob medida', metric: '[+00%]', label: '[métrica de resultado]' },
    { name: '[Nome do projeto]', client: '[Cliente] · Relatórios mensais gerados automaticamente.', type: 'Automação', metric: '[0h]', label: '[economizadas por semana]' },
    { name: '[Nome do projeto]', client: '[Cliente] · Chatbot que responde dúvidas no WhatsApp.', type: 'Inteligência artificial', metric: '[00%]', label: '[das dúvidas resolvidas sem atendente]' },
    { name: '[Nome do projeto]', client: '[Cliente] · App para organizar voluntários e doações.', type: 'Software sob medida', metric: '[000]', label: '[voluntários cadastrados]' },
    { name: '[Nome do projeto]', client: '[Cliente] · Mapeamento de processos e plano de digitalização.', type: 'Consultoria', metric: '[0]', label: '[processos digitalizados]' }
  ];

  const FAQ = [
    ['Quanto custa um projeto com a LUNA?', 'Depende do escopo. Como somos uma associação sem fins lucrativos, nossos valores ficam abaixo da média do mercado. Na primeira conversa, que é gratuita, você já sai com uma estimativa.'],
    ['Por que contratar uma empresa júnior?', 'Você recebe um projeto com padrão de mercado, feito por estudantes capacitados e acompanhados, por um investimento acessível. E ainda ajuda a formar novos profissionais.'],
    ['Estudantes conseguem entregar um projeto profissional?', 'Sim. Trabalhamos com processo definido, revisão de código, gestão de projeto e [acompanhamento de professores]. Veja as missões que já entregamos.'],
    ['Quanto tempo leva?', 'Uma automação simples leva em média 2 semanas; sistemas, aplicativos e soluções com IA, de 4 a 14 semanas dependendo da complexidade do sistema. O prazo exato vem por escrito na proposta.'],
    ['E depois que o projeto for entregue?', 'Damos 2 semanas de suporte para ajustes e treinamos sua equipe para usar a solução sem depender da gente.'],
    ['Como funciona contrato e pagamento?', 'Contrato formal com CNPJ, emissão de nota fiscal e pagamento [dividido por etapa entregue].']
  ];

  return { WORDS, SERVICES, CASES, FAQ };
})();
