import SectionReveal from '@/components/SectionReveal';
import { Section, Heading, CtaButton, GhostLink, ArchitectureDiagram, MissionDemo, StatusBadge, CheckList, FinalCta } from '@/components/v2';
import { FLIP_JOURNEY, ECOSYSTEM, EVOLUTION, GOVERNANCE, LEVELS } from '@/content/site';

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
              Concebido para transformar conhecimento empresarial em capacidade de análise, planejamento, colaboração e execução. Uma inteligência que evolui com a organização, utiliza os sistemas e recursos autorizados e acompanha os objetivos definidos pelo empresário.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-9">
              <CtaButton testId="flipos-cta-hero" />
              <GhostLink to="/consultoria">Como a consultoria usa o Flip OS</GhostLink>
            </div>
          </SectionReveal>
          <SectionReveal instant className="lg:col-span-5">
            <div className="bg-[#160907]/85 border border-[#3A231D] rounded-3xl p-5 md:p-6"><ArchitectureDiagram compact /></div>
          </SectionReveal>
        </div>
      </section>

      <Section tone="alt" labelledBy="jornada">
        <Heading id="jornada" title="Do conhecimento ao aprendizado." text="O Flip OS é organizado pela forma como uma empresa pensa e age, e não por uma lista de funcionalidades." />
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {FLIP_JOURNEY.map((j, i) => (
            <li key={j.title} className="list-none"><SectionReveal delay={i * 0.05} className="h-full">
              <div className="h-full bg-[#160907] border border-[#3A231D] rounded-2xl p-5">
                <p className="text-brand-cta font-sora font-bold text-sm mb-2">{i + 1}</p>
                <h3 className="font-sora font-semibold text-brand-text mb-1.5">{j.title}</h3>
                <p className="text-brand-subtle text-sm leading-relaxed">{j.desc}</p>
              </div>
            </SectionReveal></li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="niveis">
        <Heading id="niveis" title="O que é inteligência institucional."
          text="É a capacidade da organização de preservar e evoluir seu conhecimento, compreender sua situação, aprender com decisões, coordenar diferentes competências e acompanhar objetivos ao longo do tempo. A IA é um mecanismo dessa inteligência, não o seu único componente: o conhecimento humano e os sistemas de origem continuam essenciais." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {LEVELS.map((l, i) => (
            <SectionReveal key={l.name} delay={i * 0.08}>
              <div className={`h-full rounded-2xl p-6 border ${i === 2 ? 'border-[#CA6E23]/60 bg-[#CA6E23]/10' : 'border-[#3A231D] bg-brand-surface1'}`}>
                <h3 className="font-sora text-lg font-semibold text-brand-text mb-2">{l.name}</h3>
                <p className="text-brand-subtle text-sm leading-relaxed">{l.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
        <p className="text-brand-subtle text-sm mt-6">Não se trata de consciência, inteligência geral ou autonomia ilimitada, nem de garantia de lucro.</p>
      </Section>

      <Section tone="alt" labelledBy="ecossistema">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <Heading id="ecossistema" title="Os componentes do ecossistema e o estágio de cada um."
              text="O Flip OS é a camada executiva e institucional. Não substitui o seu CRM ou ERP: conecta-se a eles." />
            <ul className="flex flex-col gap-3">
              {ECOSYSTEM.map((c) => (
                <li key={c.name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 items-start bg-[#160907] border border-[#3A231D] rounded-xl p-4">
                  <div>
                    <p className="font-sora font-semibold text-brand-text">{c.name}</p>
                    <p className="text-brand-subtle text-sm mt-0.5 leading-relaxed">{c.desc}</p>
                  </div>
                  <StatusBadge status={c.status} />
                </li>
              ))}
            </ul>
            <p className="text-brand-subtle text-xs mt-4">O acesso a cada componente depende do escopo contratado e da disponibilidade efetiva dos módulos.</p>
          </div>
          <SectionReveal delay={0.15} direction="right" className="lg:col-span-5">
            <div className="bg-[#160907] border border-[#3A231D] rounded-3xl p-5 md:p-6"><ArchitectureDiagram /></div>
          </SectionReveal>
        </div>
      </Section>

      <Section labelledBy="cerebro">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <Heading id="cerebro" title="Cérebro empresarial: conhecimento que permanece." />
            <SectionReveal>
              <div className="space-y-4 text-brand-muted leading-relaxed">
                <p>A memória empresarial é mais do que um repositório de arquivos. Ela busca preservar contexto, histórico, decisões e relações, sem depender de um único modelo de IA. O conhecimento permanece sob controle da empresa.</p>
                <p>Separamos três tipos de informação: dados oficiais, que continuam sendo consultados nos sistemas de origem; memórias consolidadas, validadas ao longo do trabalho; e hipóteses, que precisam ser verificadas antes de virar decisão.</p>
                <p>Cada agente recupera apenas o conhecimento necessário para sua missão. O objetivo é reduzir repetição e desperdício de processamento sem sacrificar precisão, evidências, permissões ou atualidade.</p>
              </div>
            </SectionReveal>
          </div>
          <div>
            <Heading id="governanca" title="Autonomia com governança." />
            <SectionReveal>
              <p className="text-brand-muted leading-relaxed mb-6">Missões de dias, semanas ou meses funcionam como sequências de trabalho persistentes, com metas, prazos, orçamento, evidências e checkpoints. Não é uma IA raciocinando sem parar, e sim um plano acompanhado.</p>
              <CheckList items={GOVERNANCE} />
            </SectionReveal>
          </div>
        </div>
      </Section>

      <Section tone="alt" labelledBy="demo">
        <Heading id="demo" title="Você define o objetivo. A inteligência ajuda a transformar o objetivo em trabalho." />
        <MissionDemo />
      </Section>

      <Section labelledBy="evolucao">
        <Heading id="evolucao" title="Visão de evolução do Flip OS."
          text="Capacidades em desenvolvimento ou planejadas. Nenhuma delas é oferecida hoje como recurso pronto." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {EVOLUTION.map((e, i) => (
            <SectionReveal key={e.name} delay={(i % 3) * 0.08}>
              <div className="h-full bg-brand-surface1 border border-dashed border-[#5a3a2e] rounded-2xl p-6">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-sora text-base font-semibold text-brand-text">{e.name}</h3>
                  <StatusBadge status="futuro" />
                </div>
                <p className="text-brand-subtle text-sm leading-relaxed">{e.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </Section>

      <FinalCta title="Quer entender como o Flip OS pode apoiar a sua empresa?" text="Começamos por uma conversa sobre seus objetivos e sistemas atuais. A partir dela, mostramos o que faz sentido para o seu momento." />
    </div>
  );
}
