import SectionReveal from '@/components/SectionReveal';
import { Section, Heading, CtaButton, GhostLink, GoalCard, MissionDemo, CheckList, FinalCta } from '@/components/v2';
import { FLIP_JOURNEY, FLIP_BENEFITS, GOVERNANCE, LEVELS } from '@/content/site';

export default function FlipOS() {
  return (
    <div data-testid="flipos-page">
      <section className="relative overflow-hidden hero-glow grain pt-32 md:pt-40 pb-20" aria-labelledby="flipos-title">
        <div className="absolute inset-0 diag-stripes opacity-60" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <SectionReveal instant className="lg:col-span-7">
            <p className="text-brand-cta font-semibold text-sm md:text-base mb-4">Tecnologia proprietária da Pollo.ag</p>
            <h1 id="flipos-title" className="font-sora text-4xl md:text-5xl lg:text-6xl font-bold text-brand-text leading-[1.06] text-balance">
              Flip OS: a inteligência institucional do <span className="gradient-text">seu negócio.</span>
            </h1>
            <p className="text-brand-muted text-lg mt-6 leading-relaxed max-w-2xl">
              Concebido para transformar o conhecimento da empresa em capacidade de análise, planejamento e execução. Uma inteligência que evolui com a organização e acompanha os objetivos definidos pelo empresário.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-9">
              <CtaButton testId="flipos-cta-hero" />
              <GhostLink to="/consultoria">Como a consultoria usa o Flip OS</GhostLink>
            </div>
          </SectionReveal>
          <SectionReveal instant className="lg:col-span-5"><GoalCard /></SectionReveal>
        </div>
      </section>

      <Section tone="alt" labelledBy="beneficios">
        <Heading id="beneficios" title="O que o Flip OS faz pela sua empresa." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FLIP_BENEFITS.map((b, i) => (
            <SectionReveal key={b.title} delay={(i % 3) * 0.08}>
              <div className="h-full bg-[#160907] border border-[#3A231D] rounded-2xl p-6">
                <h3 className="font-sora text-lg font-semibold text-brand-text mb-2">{b.title}</h3>
                <p className="text-brand-subtle text-sm leading-relaxed">{b.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
        <p className="text-brand-subtle text-sm mt-6">Os recursos disponíveis dependem do escopo contratado. Alguns estão em evolução, e isso fica claro na proposta.</p>
      </Section>

      <Section labelledBy="jornada">
        <Heading id="jornada" title="Do conhecimento ao aprendizado." text="O Flip OS acompanha a forma como uma empresa pensa e age." />
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {FLIP_JOURNEY.map((j, i) => (
            <li key={j.title} className="list-none"><SectionReveal delay={i * 0.05} className="h-full">
              <div className="h-full bg-brand-surface1 border border-[#3A231D] rounded-2xl p-5">
                <p className="text-brand-cta font-sora font-bold text-sm mb-2">{i + 1}</p>
                <h3 className="font-sora font-semibold text-brand-text mb-1.5">{j.title}</h3>
                <p className="text-brand-subtle text-sm leading-relaxed">{j.desc}</p>
              </div>
            </SectionReveal></li>
          ))}
        </ol>
      </Section>

      <Section tone="alt" labelledBy="niveis">
        <Heading id="niveis" title="O que é inteligência institucional."
          text="É a capacidade da empresa de preservar e evoluir seu conhecimento, compreender sua situação, aprender com as decisões e acompanhar objetivos ao longo do tempo. A inteligência artificial é parte disso, mas o conhecimento das pessoas e os sistemas da empresa continuam essenciais." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {LEVELS.map((l, i) => (
            <SectionReveal key={l.name} delay={i * 0.08}>
              <div className={`h-full rounded-2xl p-6 border ${i === 2 ? 'border-[#CA6E23]/60 bg-[#CA6E23]/10' : 'border-[#3A231D] bg-[#160907]'}`}>
                <h3 className="font-sora text-lg font-semibold text-brand-text mb-2">{l.name}</h3>
                <p className="text-brand-subtle text-sm leading-relaxed">{l.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
        <p className="text-brand-subtle text-sm mt-6">Não se trata de uma inteligência que decide sozinha, nem de garantia de lucro.</p>
      </Section>

      <Section labelledBy="comando">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <Heading id="comando" title="Autonomia com o empresário no comando."
            text="Objetivos de semanas ou meses são acompanhados como um plano: metas, prazos, orçamento e revisões periódicas. A tecnologia ajuda a executar, mas as decisões importantes continuam sendo suas." />
          <SectionReveal delay={0.1}><CheckList items={GOVERNANCE} /></SectionReveal>
        </div>
      </Section>

      <Section tone="alt" labelledBy="demo">
        <Heading id="demo" title="Você define o objetivo. A inteligência ajuda a transformar o objetivo em trabalho." />
        <MissionDemo />
      </Section>

      <FinalCta title="Quer entender como o Flip OS pode apoiar a sua empresa?" text="Começamos por uma conversa sobre seus objetivos e as ferramentas que você já usa. A partir dela, mostramos o que faz sentido para o seu momento." />
    </div>
  );
}
