// Fonte única de SEO do site: dados da empresa, metadados por rota e rotas do sitemap.
// O script scripts/prerender.mjs e o sitemap.xml usam INDEXABLE_ROUTES.

export const SITE = {
  url: 'https://agenciapollo.com.br',
  name: 'pollo.ag',
  legalName: 'Agência Pollo',
  phone: '+55 86 99484-9285',
  phoneDisplay: '(86) 9 9484-9285',
  whatsapp: '5586994849285',
  email: 'atendimento@agenciapollo.com.br',
  street: 'Av. Homero Castelo Branco, 1956 – Sala 01',
  poBox: '1095',
  addressDisplay: 'Av. Homero Castelo Branco, 1956 – Sala 01 · Caixa Postal 1095',
  city: 'Teresina',
  region: 'PI',
  ogImage: '/og-image.png',
  // Preencher quando os perfis oficiais estiverem definidos (aparecem no rodapé e no schema).
  sameAs: [],
};

// Destino de todos os botões de chamada para ação (CTA) do site.
export const CTA_URL = 'https://app.flipform.com.br/chat/helena-meta-app-review';

export const whatsappLink = (text) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

const T = (t) => `${t} | pollo.ag`;

export const ROUTE_META = {
  '/': {
    title: 'Pollo.ag | Consultoria estratégica e inteligência empresarial',
    description:
      'Consultoria estratégica e inteligência institucional para empresas que querem crescer com rentabilidade e controle. Conheça nossa metodologia e o Flip OS.',
  },
  '/consultoria': {
    title: 'Consultoria Estratégica Empresarial Contínua | Pollo.ag',
    description:
      'Consultoria estratégica contínua para empresas: diagnóstico, metas, crescimento comercial, indicadores e acompanhamento executivo, com apoio do Flip OS.',
  },
  '/flip-os': {
    title: 'Flip OS — Inteligência Institucional para Empresas | Pollo.ag',
    description:
      'Flip OS: tecnologia proprietária da Pollo.ag que conecta conhecimento, dados, pessoas, agentes e sistemas para apoiar decisões e execução, com governança do empresário.',
  },
  '/trafego-pago': {
    title: 'Agência de Tráfego Pago em Teresina — Meta e Google Ads',
    description:
      'Gestão de tráfego pago em Meta Ads e Google Ads para empresas de Teresina e de todo o Brasil. Estratégia, criativos e otimização com foco em vendas.',
  },
  '/redes-sociais': {
    title: 'Gestão de Redes Sociais em Teresina | pollo.ag',
    description:
      'Gestão de redes sociais com linha editorial, produção de conteúdo e captação para empresas de Teresina. Instagram e Facebook que geram resultado.',
  },
  '/whatsapp-ia': {
    title: 'Atendimento no WhatsApp com IA para Empresas | pollo.ag',
    description:
      'Automatize o atendimento e as vendas no WhatsApp com agentes de IA integrados ao seu CRM. Respostas 24h, qualificação de leads e follow-up automático.',
  },
  '/ia-aplicada': {
    title: 'IA Aplicada e Automação para Empresas | pollo.ag',
    description:
      'Automação de processos com inteligência artificial: copilots, fluxos em n8n e integrações que reduzem retrabalho e aumentam a produtividade do time.',
  },
  '/crm': {
    title: 'Implantação e Auditoria de CRM | pollo.ag',
    description:
      'CRM como motor de receita: auditoria em 10 dias, ativação, retenção e reativação da base de clientes integradas ao WhatsApp e ao tráfego pago.',
  },
  '/seo': {
    title: 'SEO e Conteúdo para Empresas | pollo.ag',
    description:
      'Diagnóstico de SEO e estratégia de conteúdo que gera demanda orgânica qualificada. Mais visitas do Google e mais leads, sem depender só de anúncios.',
  },
  '/solucoes': {
    title: 'Soluções: Crescimento, Gestão e Dados | Pollo.ag',
    description:
      'Crescimento comercial, inteligência de gestão, eficiência operacional e integração de dados para empresas B2B, clínicas, escritórios e prestadores de serviços.',
  },
  '/metodo': {
    title: 'Como Trabalhamos: Método Pollo 360° | Pollo.ag',
    description:
      'Diagnosticar, conectar, planejar, executar, mensurar e evoluir: o ciclo contínuo da Pollo.ag para transformar objetivos em resultados acompanhados.',
  },
  '/sobre': {
    title: 'Sobre a Pollo.ag — Inteligência que gera valor',
    description:
      'A Pollo.ag, de Teresina (PI), une consultoria estratégica contínua e a tecnologia própria Flip OS para ajudar empresas de todo o Brasil a crescer com controle.',
  },
  '/diagnostico': {
    title: 'Diagnóstico de Marketing Digital Gratuito | pollo.ag',
    description:
      'Descubra em 7 a 10 dias onde está o gargalo do seu crescimento: aquisição, conversão ou retenção. Agende seu diagnóstico estratégico com a pollo.ag.',
  },
  '/contato': {
    title: `Agendar Conversa Estratégica | Pollo.ag, Teresina ${SITE.phoneDisplay}`,
    description:
      'Agende uma conversa estratégica com a Pollo.ag. WhatsApp (86) 9 9484-9285, e-mail atendimento@agenciapollo.com.br. Av. Homero Castelo Branco, 1956, Teresina – PI.',
  },
  '/conteudos': {
    title: 'Blog de Tráfego Pago, CRM e IA | pollo.ag',
    description:
      'Artigos práticos sobre tráfego pago, CRM, automação com IA e crescimento para empresas.',
    // Sem posts publicados, a página não deve entrar no índice. Tirar quando houver artigos.
    noindex: true,
  },
};

export const NOT_FOUND_META = {
  title: T('Página não encontrada'),
  description: 'A página que você procurou não existe. Veja as soluções da pollo.ag ou fale com a gente.',
  noindex: true,
};

// Rotas que vão para o sitemap e são pré-renderizadas.
export const INDEXABLE_ROUTES = Object.keys(ROUTE_META).filter((p) => !ROUTE_META[p].noindex);
// Rotas pré-renderizadas (inclui as noindex, para servirem HTML correto).
export const PRERENDER_ROUTES = Object.keys(ROUTE_META);

export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: SITE.legalName,
  url: SITE.url,
  logo: `${SITE.url}/icon-512.png`,
  image: `${SITE.url}${SITE.ogImage}`,
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.street,
    postOfficeBoxNumber: SITE.poBox,
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    addressCountry: 'BR',
  },
  areaServed: [
    { '@type': 'City', name: 'Teresina' },
    { '@type': 'State', name: 'Piauí' },
    { '@type': 'Country', name: 'Brasil' },
  ],
  description: 'Consultoria estratégica e inteligência institucional para empresas que querem crescer com rentabilidade e controle.',
  slogan: 'Inteligência que gera valor.',
  knowsAbout: [
    'Consultoria estratégica empresarial', 'Inteligência empresarial', 'Inteligência artificial para empresas',
    'Gestão orientada por dados', 'Integração de sistemas empresariais',
    'Tráfego pago', 'CRM', 'Automação com IA', 'Atendimento no WhatsApp', 'SEO', 'Gestão de redes sociais',
  ],
  ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
};
