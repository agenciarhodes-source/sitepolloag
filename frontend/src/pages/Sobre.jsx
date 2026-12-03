import SectionReveal from '@/components/SectionReveal';
import { Section, Heading, CtaButton, GhostLink, FinalCta } from '@/components/v2';
import { PILLARS } from '@/content/site';

const ROLES = [
  { name: 'Pollo.ag', desc: 'A parceira: relacionamento, diagnóstico, metodologia e acompanhamento humano.' },
  { name: 'Consultoria', desc: 'O serviço: compreender o negócio, definir prioridades e orientar a execução.' },
  { name: 'Flip OS', desc: 'A tecnologia: preserva o conhecimento da empresa, conecta informações e acompanha os objetivos.' },
  { name: 'Empresário', desc: 'O comando: define objetivos, mantém a autoridade e aprova as decisões críticas.' },
  { name: 'Resultado', desc: 'O objetivo: crescimento sustentável, rentabilidade, caixa, demanda e retenção.' },
];

export default function Sobre() {
  return (
    <div data-testid="sobre-page">
      <section className="relative overflow-hidden hero-glow grain pt-32 md:pt-40 pb-20" aria-labelledby="sobre-title">
        <div className="absolute inset-0 diag-stripes opacity-60" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <SectionReveal instant>
            <p className="text-brand-cta font-semibold text-sm md:text-base mb-4">Sobre a Pollo.ag</p>
            <h1 id="sobre-title" className="font-sora text-4xl md:text-5xl lg:text-6xl font-bold text-brand-text leading-[1.06] text-balance">
              Inteligência que <span className="gradient-text">gera valor.</span>
            </h1>
            <p className="text-brand-muted text-lg mt-6 leading-relaxed">
              A Pollo.ag nasceu fazendo marketing de performance, CRM e automação para empresas que queriam crescer com método. Hoje, unimos essa experiência de execução a uma consultoria estratégica contínua e a uma tecnologia própria, o Flip OS.
            </p>
            <p className="text-brand-muted text-base mt-4 leading-relaxed">
              Não queremos vender inteligência artificial por si só. Queremos ajudar empresas a melhorar seu desempenho construindo uma inteligência institucional que evolui com o negócio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-9">
              <CtaButton testId="sobre-cta-hero" />
              <GhostLink to="/flip-os">Conhecer o Flip OS</GhostLink>
            </div>
          </SectionReveal>
          <SectionReveal instant>
            <div className="bg-[#160907]/85 border border-[#3A231D] rounded-3xl p-8">
              <blockquote className="font-sora text-xl font-medium text-brand-text leading-relaxed">
                “Menos ruído, mais resultado. Menos esforço disperso, mais clareza sobre o que funciona.”
              </blockquote>
              <p className="text-brand-subtle text-sm mt-4">Diego Martins, Pollo.ag</p>
            </div>
          </SectionReveal>
        </div>
      </section>

      <Section tone="alt" labelledBy="papeis">
        <Heading id="papeis" title="Cada um no seu papel." text="A Pollo.ag é a parceira. A consultoria é o serviço. O Flip OS é a tecnologia. O empresário mantém o comando. O resultado econômico orienta o trabalho." />
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ROLES.map((r, i) => (
            <li key={r.name} className="list-none"><SectionReveal delay={i * 0.06} className="h-full">
              <div className={`h-full rounded-2xl p-6 border ${r.name === 'Resultado' ? 'border-[#CA6E23]/60 bg-[#CA6E23]/10' : 'border-[#3A231D] bg-[#160907]'}`}>
                <h3 className="font-sora text-lg font-semibold text-brand-text mb-2">{r.name}</h3>
                <p className="text-brand-subtle text-sm leading-relaxed">{r.desc}</p>
              </div>
            </SectionReveal></li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="principios">
        <Heading id="principios" title="O que guia o nosso trabalho." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-8">
          {PILLARS.map((p, i) => (
            <SectionReveal key={p.title} delay={i * 0.06}>
              <div className="border-t-2 border-[#CA6E23]/70 pt-4">
                <h3 className="font-sora text-base font-semibold text-brand-text mb-1.5">{p.title}</h3>
                <p className="text-brand-subtle text-sm leading-relaxed">{p.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </Section>

      <FinalCta />
    </div>
  );
}
