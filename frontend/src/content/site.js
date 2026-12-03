// Conteúdo institucional v2 (Prompt Mestre V2.0 — Pollo.ag + Flip OS).
// Todos os textos das páginas novas ficam aqui para facilitar revisão e manutenção.
// Regra: nada de números de clientes, depoimentos ou recursos "disponíveis" sem evidência.

export const CTA_LABEL = 'Agendar conversa estratégica';

export const SIGNATURE = 'Inteligência que gera valor.';

// ---------- Status do ecossistema ----------
// Inventário público. Classificação: disponivel | homologacao | desenvolvimento | futuro.
// PENDENTE DE VALIDAÇÃO (Diego): confirmar o status de cada item antes de publicar.
// Na ausência de evidência, nada é marcado como disponível.
export const STATUS = {
  disponivel: { label: 'Disponível', tone: 'ok' },
  homologacao: { label: 'Em homologação', tone: 'mid' },
  desenvolvimento: { label: 'Em desenvolvimento', tone: 'mid' },
  futuro: { label: 'Visão futura', tone: 'low' },
};

export const ECOSYSTEM = [
  { name: 'FlipForm', status: 'disponivel', desc: 'Plataforma operacional: organização de processos e dados comerciais.' },
  { name: 'Pollo CEO', status: 'desenvolvimento', desc: 'Interface executiva conversacional para perguntas, análises, objetivos e coordenação.' },
  { name: 'Cérebro', status: 'desenvolvimento', desc: 'Memória empresarial persistente, compartilhada conforme permissões e independente do modelo de IA.' },
  { name: 'Flip Intelligence', status: 'desenvolvimento', desc: 'Análise, indicadores, visualizações e previsões, integrada ao FlipForm.' },
  { name: 'Flip Ads', status: 'desenvolvimento', desc: 'Inteligência de aquisição, campanhas e marketing, integrada ao FlipForm.' },
  { name: 'Flip Voice', status: 'desenvolvimento', desc: 'Infraestrutura de comunicação por voz.' },
  { name: 'Agentes especializados', status: 'desenvolvimento', desc: 'Apoio à análise e à execução por área, sob limites e permissões.' },
  { name: 'Integrações', status: 'homologacao', desc: 'Conexão autorizada com sistemas internos e externos, conforme viabilidade técnica.' },
];

export const EVOLUTION = [
  { name: 'Missões de longo prazo', desc: 'Objetivos acompanhados por dias, semanas ou meses como sequências de trabalho persistentes, com checkpoints.' },
  { name: 'Reuniões inteligentes', desc: 'Reuniões entre consultores, empresário e agentes, com pauta, registro e próximos passos.' },
  { name: 'Dreaming', desc: 'Consolidação periódica do conhecimento e descoberta de padrões verificáveis.' },
  { name: 'Grafos de conhecimento', desc: 'Relações entre clientes, decisões, processos e resultados, para dar contexto às análises.' },
  { name: 'Colaboração entre agentes', desc: 'Especialistas que compartilham o mesmo contexto autorizado e somam perspectivas.' },
  { name: 'Recuperação seletiva de contexto', desc: 'Cada agente usa só o conhecimento necessário para a missão, consultando a fonte original quando preciso.' },
];

// ---------- Home ----------
export const PAINS = [
  { title: 'Dados dispersos', desc: 'CRM, financeiro, atendimento, marketing e planilhas contam histórias diferentes sobre o mesmo mês.' },
  { title: 'Decisões sem contexto', desc: 'Falta clareza sobre lucro, caixa e o retorno real de cada investimento.' },
  { title: 'Estratégias sem acompanhamento', desc: 'A reunião termina com boas ideias e nenhuma ação com dono, prazo e indicador.' },
  { title: 'Investimentos sem retorno demonstrável', desc: 'Ferramentas e automações aumentam a complexidade sem mostrar ganho econômico.' },
];

export const SOLUTION_BLOCKS = [
  { title: 'Consultoria estratégica', desc: 'Diagnóstico, planejamento, orientação e acompanhamento humano.', to: '/consultoria', link: 'Conhecer a consultoria' },
  { title: 'Inteligência institucional', desc: 'Flip OS: conhecimento persistente, dados integrados, planejamento, colaboração e apoio à execução autorizada.', to: '/flip-os', link: 'Conhecer o Flip OS' },
  { title: 'Resultados mensuráveis', desc: 'Indicadores, metas e avaliação do impacto econômico de cada iniciativa.', to: '/metodo', link: 'Ver como medimos' },
];

export const PILLARS = [
  { title: 'Crescimento e rentabilidade', desc: 'Identificar oportunidades de receita, melhorar margens e proteger a geração de caixa.' },
  { title: 'Conhecimento empresarial', desc: 'Organizar e preservar o contexto, o histórico e os aprendizados do negócio.' },
  { title: 'Gestão orientada por dados', desc: 'Conectar informações relevantes para tomar decisões mais fundamentadas.' },
  { title: 'Capacidade de execução', desc: 'Desdobrar prioridades em ações, responsáveis, metas e acompanhamento.' },
  { title: 'Governança e controle', desc: 'Manter o empresário no comando dos objetivos, permissões e decisões importantes.' },
];

export const LEVELS = [
  { name: 'Software com IA', desc: 'Apoia uma tarefa dentro de uma ferramenta.' },
  { name: 'IA que utiliza ferramentas', desc: 'Coordena várias ferramentas para realizar uma atividade.' },
  { name: 'Inteligência institucional', desc: 'Mantém contexto, metas e aprendizado da empresa, coordenando pessoas, agentes e ferramentas para resultados sustentados e mensuráveis.' },
];

// Arquitetura conceitual (camadas de cima para baixo)
export const ARCHITECTURE = [
  { name: 'Empresário', sub: 'Objetivos · Governança · Autoridade', kind: 'owner' },
  { name: 'Pollo.ag', sub: 'Consultoria estratégica contínua', kind: 'service' },
  { name: 'Flip OS', sub: 'Infraestrutura de inteligência institucional', kind: 'core' },
  { name: 'Pollo CEO', sub: 'Coordenação e análise executiva', kind: 'core' },
  { name: 'Financeiro · Comercial · Marketing · Operações', sub: 'Especialistas humanos e agentes por área', kind: 'areas' },
  { name: 'Cérebro empresarial', sub: 'Conhecimento · Contexto · Histórico · Aprendizado · Missões · Colaboração · Execução · Governança', kind: 'core' },
  { name: 'Dados e integrações via API', sub: 'FlipForm · ERP · CRM · Outros sistemas', kind: 'data' },
  { name: 'Resultados acompanhados', sub: 'Lucro · Faturamento · Caixa · Retenção', kind: 'result' },
];

export const MISSION_GOAL = 'Quero aumentar meu faturamento em 30% nos próximos seis meses, preservando minha margem de lucro e a qualidade do atendimento.';

export const MISSION_STEPS = [
  { title: 'Compreender a linha de base', desc: 'Faturamento, margem, ticket, conversão e capacidade de atendimento atuais.' },
  { title: 'Consultar o conhecimento autorizado', desc: 'Histórico de vendas, campanhas, decisões anteriores e restrições do negócio.' },
  { title: 'Reunir especialistas', desc: 'Comercial, marketing, finanças e operações analisam o mesmo contexto.' },
  { title: 'Sugerir um plano com micro metas', desc: 'Metas mensais por frente, com responsáveis e indicadores.' },
  { title: 'Solicitar aprovações', desc: 'Orçamento, mudanças de preço e publicações passam pelo empresário.' },
  { title: 'Acompanhar execução e desvios', desc: 'Checkpoints, revisões periódicas e alertas quando um indicador sai da rota.' },
  { title: 'Registrar aprendizados', desc: 'O que funcionou e o que não funcionou alimenta o próximo ciclo.' },
];

export const MISSION_CADENCE = ['Agendamentos', 'Eventos', 'Tarefas persistentes', 'Checkpoints', 'Revisões periódicas'];

export const LAUNCH_EXAMPLE = [
  'Pesquisar o mercado',
  'Elaborar a estratégia',
  'Organizar materiais',
  'Preparar página e criativos com ferramentas integradas',
  'Revisar o orçamento',
  'Pedir autorização antes de publicar',
  'Acompanhar conversões',
];

export const METHOD = [
  { title: 'Diagnosticar', desc: 'Entender o negócio, seus números, objetivos e gargalos.', owner: 'Compartilha números, metas e restrições.', deliverable: 'Diagnóstico com linha de base e prioridades.', tracking: 'Indicadores de partida registrados.' },
  { title: 'Conectar', desc: 'Organizar dados e integrar fontes prioritárias autorizadas.', owner: 'Autoriza acessos e indica os sistemas de origem.', deliverable: 'Fontes priorizadas organizadas e conectadas, conforme viabilidade.', tracking: 'Qualidade e atualização dos dados.' },
  { title: 'Planejar', desc: 'Estabelecer prioridades, metas, indicadores e iniciativas.', owner: 'Define objetivos e aprova o plano.', deliverable: 'Plano com metas, responsáveis e indicadores.', tracking: 'Metas por período.' },
  { title: 'Executar', desc: 'Apoiar as ações acordadas com pessoas, processos e tecnologia.', owner: 'Aprova ações críticas e mobiliza a equipe.', deliverable: 'Ações em andamento, com responsáveis.', tracking: 'Andamento das iniciativas.' },
  { title: 'Mensurar', desc: 'Comparar resultados com linha de base e metas, avaliando custos e benefícios.', owner: 'Participa da leitura dos resultados.', deliverable: 'Relatório executivo de impacto.', tracking: 'Resultado econômico versus linha de base.' },
  { title: 'Evoluir', desc: 'Revisar estratégias, preservar aprendizados e estabelecer novas prioridades.', owner: 'Decide as próximas prioridades.', deliverable: 'Plano revisado para o próximo ciclo.', tracking: 'Aprendizados registrados.' },
];

export const METRICS_PRIMARY = [
  'Lucro líquido em reais',
  'Geração de caixa operacional',
  'Faturamento e crescimento',
  'Margem líquida',
  'Retenção',
  'Retorno dos investimentos',
];
export const METRICS_SECONDARY = ['Horas economizadas', 'Tarefas automatizadas', 'Quantidade de agentes', 'Custo de IA'];

// Exemplo hipotético (documento de métricas do projeto). Não é case nem resultado de cliente.
export const METRICS_EXAMPLE = [
  { label: 'Faturamento', before: 100, after: 25, unit: 'mil' },
  { label: 'Despesas', before: 70, after: 15, unit: 'mil' },
  { label: 'Lucro líquido', before: 30, after: 10, unit: 'mil' },
];

export const DIFFERENTIALS = [
  { title: 'Acompanhamento contínuo', desc: 'O relacionamento não termina na entrega de um relatório ou de uma ferramenta.' },
  { title: 'Consultoria e tecnologia integradas', desc: 'Conhecimento humano, dados e recursos tecnológicos trabalhando juntos.' },
  { title: 'Conhecimento que permanece', desc: 'Uma memória institucional viva, com histórico, fontes e portabilidade, que continua mesmo quando o modelo de IA muda.' },
  { title: 'Inteligência orientada a objetivos', desc: 'Metas desdobradas em missões e ações acompanháveis, não em comandos isolados.' },
  { title: 'Colaboração multidisciplinar', desc: 'Especialistas humanos e agentes com perspectivas diferentes sobre o mesmo contexto autorizado.' },
  { title: 'Integração com o que você já usa', desc: 'Menos substituições desnecessárias, quando tecnicamente viável.' },
  { title: 'Foco em impacto econômico', desc: 'Iniciativas acompanhadas por benefícios, custos, riscos e resultados.' },
  { title: 'Autoridade do empresário', desc: 'Ações críticas e mudanças relevantes dependem das permissões e aprovações que você definir.' },
];

export const SEGMENTS = [
  { title: 'Empresas B2B', desc: 'Qualidade da demanda, conversão, pipeline, contratos, aquisição e rentabilidade comercial.' },
  { title: 'Clínicas odontológicas', desc: 'Agendamentos, comparecimento, ocupação, conversão de tratamentos e retenção, respeitando privacidade e normas profissionais.' },
  { title: 'Escritórios de advocacia', desc: 'Organização do atendimento, processos comerciais permitidos, conversão e produtividade, respeitando as normas da profissão.' },
  { title: 'Prestadores de serviços', desc: 'Precificação, capacidade operacional, custos, carteira e crescimento.' },
];

export const EVIDENCE_STEPS = [
  { title: 'Linha de base', desc: 'Registramos onde a empresa está antes de qualquer iniciativa.' },
  { title: 'Plano de ação', desc: 'Cada iniciativa tem objetivo, indicador, responsável e custo estimado.' },
  { title: 'Acompanhamento', desc: 'Comparamos o realizado com a linha de base e com a meta, período a período.' },
  { title: 'Revisão', desc: 'Separamos o que veio da iniciativa do que veio do mercado, e ajustamos o plano.' },
];

export const FAQ = [
  { q: 'A Pollo.ag é uma consultoria ou um software?', a: 'A oferta combina consultoria estratégica contínua e tecnologia proprietária. O Flip OS apoia a entrega conforme o escopo contratado.' },
  { q: 'Preciso substituir meu CRM ou ERP?', a: 'Não necessariamente. Avaliamos os sistemas atuais e as possibilidades de integração. A viabilidade depende dos acessos, interfaces disponíveis e requisitos técnicos.' },
  { q: 'A inteligência artificial toma decisões no lugar do empresário?', a: 'Não. O empresário define objetivos e autoridade. As ações são limitadas por permissões e aprovações aplicáveis.' },
  { q: 'Como os resultados são acompanhados?', a: 'Definimos indicadores, linha de base e metas compatíveis com o negócio, acompanhando a evolução e os custos das iniciativas. Não garantimos resultados financeiros específicos.' },
  { q: 'Como funciona a contratação?', a: 'Começamos por uma conversa para compreender a empresa, suas prioridades e o escopo adequado. A proposta comercial é apresentada após essa avaliação.' },
  { q: 'Todos os recursos do Flip OS estão disponíveis?', a: 'A disponibilidade depende dos módulos homologados, integrações e escopo contratado. Na página do Flip OS, cada componente mostra seu estágio atual.' },
];

// ---------- Consultoria ----------
export const CONSULTING_AREAS = [
  { title: 'Diagnóstico empresarial', desc: 'Leitura dos números, da operação, dos gargalos e das oportunidades.' },
  { title: 'Estratégia e metas', desc: 'Prioridades definidas com o proprietário, com metas e indicadores claros.' },
  { title: 'Crescimento comercial', desc: 'Demanda, conversão, carteira e retenção, incluindo marketing e tráfego quando fazem parte da estratégia.' },
  { title: 'Dados e indicadores', desc: 'Painéis e rotinas que mostram lucro, caixa, faturamento e retorno das iniciativas.' },
  { title: 'Eficiência e processos', desc: 'Menos retrabalho e gargalos, com automação onde ela traz ganho econômico.' },
  { title: 'Acompanhamento executivo', desc: 'Revisões periódicas, leitura de resultados e atualização do plano.' },
  { title: 'Tecnologia a serviço da consultoria', desc: 'O Flip OS amplia a capacidade e a continuidade do trabalho, sem substituir a responsabilidade profissional.' },
];

export const CONSULTANT_ROLE = [
  'Entender o negócio',
  'Estabelecer prioridades com o proprietário',
  'Avaliar oportunidades e riscos',
  'Orientar a execução',
  'Interpretar os resultados',
];

// Rotina de referência — ajustável ao contrato. PENDENTE DE VALIDAÇÃO comercial.
export const ROUTINE = [
  'Revisão mensal com o consultor',
  'Acompanhamento semanal de indicadores',
  'Relatórios executivos',
  'Ações priorizadas',
  'Revisão de impacto',
  'Atualização do plano',
];

// Competências que continuam na oferta, como instrumentos da estratégia
export const CAPABILITIES = [
  { title: 'Tráfego pago', to: '/trafego-pago' },
  { title: 'Redes sociais e conteúdo', to: '/redes-sociais' },
  { title: 'WhatsApp com IA', to: '/whatsapp-ia' },
  { title: 'IA aplicada e automação', to: '/ia-aplicada' },
  { title: 'CRM e retenção', to: '/crm' },
  { title: 'SEO e conteúdo', to: '/seo' },
];

// ---------- Flip OS ----------
export const FLIP_JOURNEY = [
  { title: 'Conhecer', desc: 'Reúne o conhecimento da empresa: histórico, decisões, processos e dados autorizados.' },
  { title: 'Compreender', desc: 'Relaciona informações para explicar a situação atual e suas causas.' },
  { title: 'Planejar', desc: 'Transforma objetivos em metas, iniciativas e micro metas.' },
  { title: 'Coordenar', desc: 'Organiza pessoas, agentes e ferramentas em torno do mesmo plano.' },
  { title: 'Executar', desc: 'Apoia ações autorizadas, dentro de limites e aprovações.' },
  { title: 'Medir', desc: 'Compara resultados com a linha de base e com as metas.' },
  { title: 'Aprender', desc: 'Registra o que funcionou para o próximo ciclo.' },
];

export const GOVERNANCE = [
  'O empresário define objetivos, prazos e orçamento',
  'Cada agente acessa somente o conhecimento autorizado',
  'Execução externa, mudanças sensíveis e compromissos financeiros dependem de aprovação',
  'A autonomia pode ser pausada, revisada ou revogada a qualquer momento',
  'Todas as ações ficam registradas para auditoria',
];

// ---------- Soluções ----------
export const PROBLEMS = [
  { title: 'Crescimento comercial', pain: 'Demanda irregular, conversão baixa e pipeline sem previsibilidade.', approach: 'Diagnóstico do funil, aquisição, atendimento e acompanhamento de carteira.', kpis: 'Receita, conversão, ticket médio, custo de aquisição.', limits: 'Verba de mídia e ferramentas de terceiros têm orçamento próprio.' },
  { title: 'Inteligência de gestão', pain: 'Decisões tomadas sem visão clara de lucro, caixa e retorno.', approach: 'Indicadores priorizados, painéis executivos e rotina de leitura de resultados.', kpis: 'Lucro líquido, geração de caixa, margem, retorno das iniciativas.', limits: 'Depende da qualidade e do acesso aos dados de origem.' },
  { title: 'Eficiência operacional', pain: 'Retrabalho, gargalos e dependência excessiva do empresário.', approach: 'Mapeamento de processos, prioridades com responsáveis e automação onde houver ganho econômico.', kpis: 'Custo por processo, prazo, capacidade de atendimento.', limits: 'Automações complexas são escopo à parte.' },
  { title: 'Integração de dados', pain: 'Informações espalhadas entre CRM, financeiro, atendimento e planilhas.', approach: 'Organização das fontes prioritárias e integração autorizada, sem trocar tudo o que funciona.', kpis: 'Cobertura e atualização dos dados usados nas decisões.', limits: 'Viabilidade depende de acessos e interfaces dos sistemas atuais.' },
];
