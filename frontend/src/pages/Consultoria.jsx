import { Link } from 'react-router-dom';
import SectionReveal from '@/components/SectionReveal';
import { Section, Heading, CtaButton, GhostLink, CheckList, FinalCta, TextLink } from '@/components/v2';
import { CONSULTING_AREAS, CONSULTANT_ROLE, ROUTINE, CAPABILITIES, METHOD } from '@/content/site';
import { ChevronRight } from 'lucide-react';

export default function Consultoria() {
  return (
    <div data-testid="consultoria-page">
      <section className="relative overflow-hidden hero-glow grain pt-32 md:pt-40 pb-20" aria-labelledby="consultoria-title">
        <div className="absolute inset-0 diag-stripes opacity-60" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <SectionReveal instant className="lg:col-span-7">
            <p className="text-brand-cta font-semibold text-sm md:text-base mb-4">Consultoria estratégica contínua</p>
            <h1 id="consultoria-title" className="font-sora text-4xl md:text-5xl lg:text-6xl font-bold text-brand-text leading-[1.06] text-balance">
              Uma parceria estratégica para o <span className="gradient-text">crescimento da sua empresa.</span>
            </h1>
            <p className="text-brand-muted text-lg mt-6 leading-relaxed max-w-2xl">
              Um consultor ao lado do empresário para entender o negócio, definir prioridades, orientar a execução e interpretar os resultados. O Flip OS aumenta a capacidade e a continuidade desse trabalho, mas não substitui a responsabilidade profissional nem a direção do cliente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-9">
              <CtaButton label="Conversar sobre minha empresa" testId="consultoria-cta-hero" />
              <GhostLink to="/metodo">Ver a metodologia</GhostLink>
            </div>
          </SectionReveal>
          <SectionReveal instant className="lg:col-span-5">
            <div className="bg-[#160907]/85 border border-[#3A231D] rounded-3xl p-7">
              <p className="font-sora font-semibold text-brand-text mb-5">O papel do consultor</p>
              <CheckList items={CONSULTANT_ROLE} />
            </div>
          </SectionReveal>
        </div>
      </section>

      <Section tone="alt" labelledBy="frentes">
        <Heading id="frentes" title="O que a consultoria cobre." text="As frentes são priorizadas no diagnóstico, de acordo com os objetivos e o momento da empresa." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CONSULTING_AREAS.map((a, i) => (
            <SectionReveal key={a.title} delay={(i % 3) * 0.08}>
              <div className={`h-full rounded-2xl p-6 border ${i === CONSULTING_AREAS.length - 1 ? 'border-[#CA6E23]/60 bg-[#CA6E23]/10' : 'border-[#3A231D] bg-[#160907]'}`}>
                <h3 className="font-sora text-lg font-semibold text-brand-text mb-2">{a.title}</h3>
                <p className="text-brand-subtle text-sm leading-relaxed">{a.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </Section>

      <Section labelledBy="rotina">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <Heading id="rotina" title="Uma rotina de acompanhamento, não um relatório entregue e esquecido."
              text="A rotina abaixo é uma referência e se ajusta ao que for combinado em contrato." />
            <CheckList items={ROUTINE} />
          </div>
          <SectionReveal delay={0.15}>
            <div className="bg-brand-surface1 border border-[#3A231D] rounded-2xl p-7">
              <p className="font-sora font-semibold text-brand-text mb-4">O ciclo de cada período</p>
              <ol className="flex flex-col gap-3">
                {METHOD.map((m, i) => (
                  <li key={m.title} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3">
                    <span className="w-7 h-7 rounded-full border border-[#CA6E23] grid place-items-center text-xs font-sora font-bold text-brand-cta">{i + 1}</span>
                    <p className="text-sm text-brand-muted"><strong className="text-brand-text">{m.title}.</strong> {m.desc}</p>
                  </li>
                ))}
              </ol>
              <div className="mt-6"><TextLink to="/metodo">Ver cada etapa em detalhe</TextLink></div>
            </div>
          </SectionReveal>
        </div>
      </Section>

      <Section tone="alt" labelledBy="competencias">
        <Heading id="competencias" title="Competências que entram quando a estratégia pede."
          text="Os serviços especializados continuam na nossa oferta, agora como instrumentos do plano de crescimento, e não como peças soltas." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CAPABILITIES.map((c) => (
            <Link key={c.to} to={c.to} className="group flex items-center justify-between gap-3 bg-[#160907] border border-[#3A231D] rounded-xl px-5 py-4 hover:border-[#CA6E23]/60 transition-colors">
              <span className="font-sora font-medium text-brand-text">{c.title}</span>
              <ChevronRight size={18} className="text-brand-cta group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </Section>

      <Section labelledBy="escopo">
        <div className="max-w-3xl">
          <Heading id="escopo" title="O que depende de escopo e orçamento próprios." />
          <SectionReveal>
            <p className="text-brand-muted leading-relaxed">
              Integrações complexas, desenvolvimento personalizado, verba de publicidade e consumo excedente de IA são avaliados à parte, quando o plano exigir. A proposta comercial é apresentada depois da conversa inicial, com escopo claro e sem promessas de uso ilimitado.
            </p>
          </SectionReveal>
        </div>
      </Section>

      <FinalCta title="Vamos conversar sobre a sua empresa?" label="Conversar sobre minha empresa" />
    </div>
  );
}
