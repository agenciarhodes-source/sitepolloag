import { Link } from 'react-router-dom';
import SectionReveal from '@/components/SectionReveal';
import { Section, Heading, CtaButton, FinalCta } from '@/components/v2';
import { PROBLEMS, SEGMENTS, CAPABILITIES } from '@/content/site';
import { ChevronRight } from 'lucide-react';

export default function Solucoes() {
  return (
    <div data-testid="solucoes-page">
      <section className="relative overflow-hidden hero-glow grain pt-32 md:pt-40 pb-16" aria-labelledby="solucoes-title">
        <div className="absolute inset-0 diag-stripes opacity-60" aria-hidden="true" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-12">
          <SectionReveal instant className="max-w-3xl">
            <p className="text-brand-cta font-semibold text-sm md:text-base mb-4">Soluções</p>
            <h1 id="solucoes-title" className="font-sora text-4xl md:text-5xl lg:text-6xl font-bold text-brand-text leading-[1.06] text-balance">
              Problemas de negócio, tratados com <span className="gradient-text">estratégia e dados.</span>
            </h1>
            <p className="text-brand-muted text-lg mt-6 leading-relaxed">
              Organizamos o trabalho pelo problema que a empresa precisa resolver. Cada frente tem uma abordagem, indicadores próprios e limites de escopo claros.
            </p>
            <div className="mt-9"><CtaButton testId="solucoes-cta" /></div>
          </SectionReveal>
        </div>
      </section>

      <Section tone="alt" labelledBy="problemas">
        <Heading id="problemas" title="Por problema empresarial." />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {PROBLEMS.map((p, i) => (
            <SectionReveal key={p.title} delay={(i % 2) * 0.08}>
              <article className="h-full bg-[#160907] border border-[#3A231D] rounded-2xl p-7">
                <h3 className="font-sora text-xl font-semibold text-brand-text mb-4">{p.title}</h3>
                <dl className="grid gap-3 text-sm">
                  {[['Dor', p.pain], ['Abordagem', p.approach], ['Indicadores', p.kpis], ['Limites de escopo', p.limits]].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 max-sm:grid-cols-1 max-sm:gap-0.5">
                      <dt className="text-brand-cta font-semibold">{k}</dt><dd className="text-brand-muted leading-relaxed">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </SectionReveal>
          ))}
        </div>
      </Section>

      <Section labelledBy="segmentos">
        <Heading id="segmentos" title="Por segmento." text="Exemplos de aplicação. O escopo de cada projeto é definido depois do diagnóstico." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SEGMENTS.map((s, i) => (
            <SectionReveal key={s.title} delay={(i % 2) * 0.08}>
              <div className="h-full bg-brand-surface1 border border-[#3A231D] rounded-2xl p-6">
                <h3 className="font-sora text-lg font-semibold text-brand-text mb-2">{s.title}</h3>
                <p className="text-brand-subtle text-sm leading-relaxed">{s.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </Section>

      <Section tone="alt" labelledBy="competencias">
        <Heading id="competencias" title="Competências especializadas." text="Instrumentos que usamos dentro da estratégia, quando o plano pede. Cada uma tem sua página com detalhes." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CAPABILITIES.map((c) => (
            <Link key={c.to} to={c.to} className="group flex items-center justify-between gap-3 bg-[#160907] border border-[#3A231D] rounded-xl px-5 py-4 hover:border-[#CA6E23]/60 transition-colors">
              <span className="font-sora font-medium text-brand-text">{c.title}</span>
              <ChevronRight size={18} className="text-brand-cta group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </Section>

      <FinalCta />
    </div>
  );
}
