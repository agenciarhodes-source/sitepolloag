import SectionReveal, { StaggerContainer, StaggerItem } from '@/components/SectionReveal';
import {
  Section, Heading, CtaButton, GhostLink, TextLink, ArchitectureDiagram, MissionDemo,
  MetricsExample, FaqList, FinalCta,
} from '@/components/v2';
import {
  PAINS, SOLUTION_BLOCKS, PILLARS, LEVELS, METHOD, METRICS_PRIMARY, METRICS_SECONDARY,
  DIFFERENTIALS, SEGMENTS, EVIDENCE_STEPS, LAUNCH_EXAMPLE,
} from '@/content/site';
import { Layers, Compass, Repeat, Wallet, BookOpen, BarChart3, ListChecks, ShieldCheck, TrendingUp } from 'lucide-react';

const PAIN_ICONS = [Layers, Compass, Repeat, Wallet];
const PILLAR_ICONS = [TrendingUp, BookOpen, BarChart3, ListChecks, ShieldCheck];

function Hero() {
  return (
    <section className="relative overflow-hidden hero-glow grain pt-32 md:pt-40 pb-20 md:pb-28" aria-labelledby="hero-title">
      <div className="absolute inset-0 diag-stripes opacity-60" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <SectionReveal instant className="lg:col-span-7">
          <p className="text-brand-cta font-semibold text-sm md:text-base mb-4">Consultoria estratégica + inteligência institucional</p>
          <h1 id="hero-title" className="font-sora text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-text leading-[1.06] tracking-tight text-balance">
            Inteligência para fazer sua empresa <span className="gradient-text">crescer.</span>
          </h1>
          <p className="text-brand-muted text-lg md:text-xl mt-6 leading-relaxed max-w-2xl">
            A Pollo.ag combina consultoria estratégica contínua e tecnologia própria para compreender seu negócio, conectar informações, orientar decisões e apoiar a execução de estratégias de crescimento, rentabilidade e controle.
          </p>
          <p className="text-brand-subtle text-base mt-4 leading-relaxed max-w-2xl">
            Com o Flip OS, construímos uma inteligência que evolui com a sua empresa e trabalha em direção aos seus objetivos, de acordo com as capacidades e integrações disponíveis.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-9">
            <CtaButton testId="hero-cta-primary" />
            <GhostLink to="/metodo">Conhecer nossa metodologia</GhostLink>
          </div>
          <p className="text-brand-subtle text-sm mt-6">Tecnologia própria. Acompanhamento humano. Foco em resultados empresariais.</p>
        </SectionReveal>
        <SectionReveal instant className="lg:col-span-5">
          <div className="bg-[#160907]/80 backdrop-blur border border-[#3A231D] rounded-3xl p-5 md:p-6 shadow-[0_30px_80px_rgba(0,0,0,.45)]">
            <ArchitectureDiagram compact />
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <Section tone="alt" labelledBy="problema">
      <Heading id="problema" title="Sua empresa não precisa de mais ferramentas desconectadas. Precisa de inteligência para crescer."
        text="Muitas empresas possuem sistemas, equipes, dados e investimentos, mas têm dificuldade de transformar tudo isso em decisões coordenadas e resultados consistentes. O desafio não é apenas operar com eficiência: é entender o que realmente contribui para o crescimento e a rentabilidade." />
      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {PAINS.map((p, i) => {
          const Icon = PAIN_ICONS[i];
          return (
            <StaggerItem key={p.title}>
              <div className="h-full bg-[#160907] border border-[#3A231D] rounded-2xl p-6">
                <Icon size={22} className="text-brand-cta mb-4" aria-hidden="true" />
                <h3 className="font-sora text-lg font-semibold text-brand-text mb-2">{p.title}</h3>
                <p className="text-brand-subtle text-sm leading-relaxed">{p.desc}</p>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </Section>
  );
}

function Solution() {
  return (
    <Section labelledBy="solucao">
      <Heading id="solucao" title="Estratégia humana. Inteligência institucional. Execução contínua."
        text="Atuamos ao lado do empresário para compreender sua operação, organizar prioridades e acompanhar indicadores. O Flip OS foi concebido para ampliar essa capacidade ao conectar dados, memória, raciocínio, agentes, processos e ferramentas, preservando o contexto e acompanhando os objetivos ao longo do tempo, dentro das integrações e permissões disponíveis." />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SOLUTION_BLOCKS.map((b, i) => (
          <SectionReveal key={b.title} delay={i * 0.1}>
            <div className={`h-full rounded-2xl p-7 border ${i === 1 ? 'border-[#CA6E23]/60 bg-gradient-to-b from-[#2a120c] to-[#1E0D0A]' : 'border-[#3A231D] bg-brand-surface1'}`}>
              <p className="font-sora text-4xl font-bold gradient-text mb-4">{i + 1}</p>
              <h3 className="font-sora text-xl font-semibold text-brand-text mb-3">{b.title}</h3>
              <p className="text-brand-subtle text-sm leading-relaxed mb-6">{b.desc}</p>
              <TextLink to={b.to}>{b.link}</TextLink>
            </div>
          </SectionReveal>
        ))}
      </div>
    </Section>
  );
}

function Pillars() {
  return (
    <Section tone="alt" labelledBy="pilares">
      <Heading id="pilares" title="Inteligência a serviço do desempenho da sua empresa."
        text="Cinco princípios orientam a nossa oferta e a evolução da nossa tecnologia." />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {PILLARS.map((p, i) => {
          const Icon = PILLAR_ICONS[i];
          return (
            <SectionReveal key={p.title} delay={i * 0.06}>
              <div className="h-full bg-[#160907] border border-[#3A231D] rounded-2xl p-6">
                <div className="w-11 h-11 rounded-xl gradient-bg grid place-items-center mb-5"><Icon size={20} className="text-[#160907]" aria-hidden="true" /></div>
                <h3 className="font-sora text-base font-semibold text-brand-text mb-2">{p.title}</h3>
                <p className="text-brand-subtle text-sm leading-relaxed">{p.desc}</p>
              </div>
            </SectionReveal>
          );
        })}
      </div>
    </Section>
  );
}

function FlipOs() {
  return (
    <Section labelledBy="flipos" className="grain">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div>
          <Heading id="flipos" title="Conheça o Flip OS, nosso sistema operacional de inteligência institucional."
            text="Uma inteligência concebida para compreender a empresa, preservar seu conhecimento, conectar sistemas, coordenar competências e acompanhar seus objetivos. O Flip OS reúne inteligência artificial, dados, memória empresarial, agentes e ferramentas em uma estrutura de planejamento, colaboração e execução autorizada. Não é o serviço inteiro: é a infraestrutura que potencializa o trabalho da Pollo.ag e do empresário." />
          <SectionReveal>
            <blockquote className="border-l-2 border-[#CA6E23] pl-5 font-sora text-lg md:text-xl text-brand-text leading-relaxed">
              Sua empresa não precisa começar do zero a cada conversa. O conhecimento deve permanecer, as decisões devem ter continuidade e as ações devem estar conectadas aos objetivos do negócio.
            </blockquote>
          </SectionReveal>
          <SectionReveal className="mt-10">
            <p className="font-sora font-semibold text-brand-text mb-4">Mais do que um software com IA</p>
            <ol className="flex flex-col gap-3">
              {LEVELS.map((l, i) => (
                <li key={l.name} className={`rounded-xl border p-4 ${i === 2 ? 'border-[#CA6E23]/60 bg-[#CA6E23]/10' : 'border-[#3A231D] bg-brand-surface1'}`}>
                  <p className="text-brand-text font-semibold text-sm">{l.name}</p>
                  <p className="text-brand-subtle text-sm mt-1">{l.desc}</p>
                </li>
              ))}
            </ol>
          </SectionReveal>
          <SectionReveal className="mt-8"><TextLink to="/flip-os">Conhecer o Flip OS</TextLink></SectionReveal>
        </div>
        <SectionReveal delay={0.15} direction="right">
          <div className="bg-[#160907] border border-[#3A231D] rounded-3xl p-5 md:p-7">
            <ArchitectureDiagram />
          </div>
        </SectionReveal>
      </div>
    </Section>
  );
}

function Mission() {
  return (
    <Section tone="alt" labelledBy="missao">
      <Heading id="missao" title="Você define o objetivo. A inteligência ajuda a transformar o objetivo em trabalho."
        text="Um exemplo de como uma meta de negócio vira um plano acompanhado, com colaboração entre áreas, aprovações e aprendizado." />
      <MissionDemo />
      <SectionReveal className="mt-8">
        <div className="bg-[#160907] border border-[#3A231D] rounded-2xl p-6">
          <p className="font-sora font-semibold text-brand-text">Visão de evolução: operação coordenada de ponta a ponta</p>
          <p className="text-brand-subtle text-sm mt-1 mb-4">Exemplo: preparar o lançamento de um produto. Possibilidade em evolução, não recurso integrado hoje.</p>
          <ol className="flex flex-wrap gap-2">
            {LAUNCH_EXAMPLE.map((s, i) => (
              <li key={s} className="text-sm text-brand-muted bg-brand-surface1 border border-[#3A231D] rounded-full px-3.5 py-1.5"><span className="text-brand-cta font-semibold mr-1.5">{i + 1}</span>{s}</li>
            ))}
          </ol>
        </div>
      </SectionReveal>
    </Section>
  );
}

function Method() {
  return (
    <Section labelledBy="metodo">
      <Heading id="metodo" title="Do diagnóstico aos resultados. Um processo contínuo de evolução."
        text="O Método Pollo 360° se repete a cada ciclo: a consultoria é recorrente, e cada volta começa com o que aprendemos na anterior." />
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        {METHOD.map((s, i) => (
          <li key={s.title} className="list-none"><SectionReveal delay={i * 0.06} className="h-full">
            <div className="h-full bg-brand-surface1 border border-[#3A231D] rounded-2xl p-5">
              <span className="w-10 h-10 rounded-full border-2 border-[#CA6E23] grid place-items-center font-sora font-bold text-brand-text mb-4">{i + 1}</span>
              <h3 className="font-sora text-base font-semibold text-brand-text mb-1.5">{s.title}</h3>
              <p className="text-brand-subtle text-sm leading-relaxed">{s.desc}</p>
            </div>
          </SectionReveal></li>
        ))}
      </ol>
      <SectionReveal className="mt-8"><TextLink to="/metodo">Entender como funciona</TextLink></SectionReveal>
    </Section>
  );
}

function Measure() {
  return (
    <Section tone="alt" labelledBy="medimos">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div>
          <Heading id="medimos" title="Mais do que produtividade. Resultado econômico."
            text="Automatizar mais não significa necessariamente lucrar mais. Nossa abordagem prioriza a saúde econômica da empresa e utiliza a eficiência operacional como um meio para construir valor." />
          <SectionReveal>
            <p className="font-sora font-semibold text-brand-text mb-3">O que vem primeiro</p>
            <ol className="flex flex-col gap-2 mb-8">
              {METRICS_PRIMARY.map((m, i) => (
                <li key={m} className="flex items-center gap-3 text-brand-muted"><span className="w-6 text-right font-sora font-bold text-brand-cta tabular-nums">{i + 1}</span>{m}</li>
              ))}
            </ol>
            <p className="text-sm text-brand-subtle">Indicadores de apoio: {METRICS_SECONDARY.join(', ').toLowerCase()}.</p>
          </SectionReveal>
        </div>
        <SectionReveal delay={0.15}><MetricsExample /></SectionReveal>
      </div>
    </Section>
  );
}

function Differentials() {
  return (
    <Section labelledBy="diferenciais">
      <Heading id="diferenciais" title="Uma parceria que conecta estratégia, tecnologia e execução." />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
        {DIFFERENTIALS.map((d, i) => (
          <SectionReveal key={d.title} delay={(i % 4) * 0.06}>
            <div className="border-t-2 border-[#CA6E23]/70 pt-4">
              <h3 className="font-sora text-base font-semibold text-brand-text mb-1.5">{d.title}</h3>
              <p className="text-brand-subtle text-sm leading-relaxed">{d.desc}</p>
            </div>
          </SectionReveal>
        ))}
      </div>
    </Section>
  );
}

function Segments() {
  return (
    <Section tone="alt" labelledBy="segmentos">
      <Heading id="segmentos" title="Inteligência aplicada à realidade do seu negócio."
        text="Exemplos de aplicação. O escopo de cada projeto é definido depois de entendermos a empresa." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SEGMENTS.map((s, i) => (
          <SectionReveal key={s.title} delay={i * 0.06}>
            <div className="h-full bg-[#160907] border border-[#3A231D] rounded-2xl p-6">
              <h3 className="font-sora text-lg font-semibold text-brand-text mb-2">{s.title}</h3>
              <p className="text-brand-subtle text-sm leading-relaxed">{s.desc}</p>
            </div>
          </SectionReveal>
        ))}
      </div>
      <SectionReveal className="mt-8"><TextLink to="/solucoes">Ver soluções</TextLink></SectionReveal>
    </Section>
  );
}

function Evidence() {
  return (
    <Section labelledBy="evidencias">
      <Heading id="evidencias" title="Estratégia acompanhada por evidências."
        text="Cada iniciativa é avaliada contra uma linha de base, com custos e benefícios à vista. É assim que separamos o que gerou resultado do que só gerou atividade." />
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {EVIDENCE_STEPS.map((s, i) => (
          <li key={s.title} className="list-none"><SectionReveal delay={i * 0.06} className="h-full">
            <div className="h-full bg-brand-surface1 border border-[#3A231D] rounded-2xl p-6">
              <p className="font-sora text-3xl font-bold gradient-text mb-3">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="font-sora text-base font-semibold text-brand-text mb-1.5">{s.title}</h3>
              <p className="text-brand-subtle text-sm leading-relaxed">{s.desc}</p>
            </div>
          </SectionReveal></li>
        ))}
      </ol>
    </Section>
  );
}

function Faq() {
  return (
    <Section tone="alt" labelledBy="faq">
      <div className="max-w-3xl mx-auto">
        <Heading id="faq" title="Perguntas frequentes." center />
        <FaqList />
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <div data-testid="home-page">
      <Hero />
      <Problem />
      <Solution />
      <Pillars />
      <FlipOs />
      <Mission />
      <Method />
      <Measure />
      <Differentials />
      <Segments />
      <Evidence />
      <Faq />
      <FinalCta />
    </div>
  );
}
