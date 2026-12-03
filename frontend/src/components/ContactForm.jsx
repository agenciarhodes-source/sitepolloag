import { useRef, useState } from 'react';
import { CheckCircle, Loader } from 'lucide-react';
import { whatsappLink } from '@/seo/config';
import { trackEvent } from '@/lib/analytics';
import { CTA_LABEL } from '@/content/site';

// Mesmo fluxo de captação do LeadForm: webhook (REACT_APP_LEAD_WEBHOOK_URL) e, sem ele ou se falhar,
// o contato segue pelo WhatsApp com os dados preenchidos. Nenhum dado pessoal vai para o analytics.
const LEAD_WEBHOOK = process.env.REACT_APP_LEAD_WEBHOOK_URL;

const SEGMENTS = ['Empresa B2B', 'Clínica odontológica', 'Escritório de advocacia', 'Prestador de serviços', 'Comércio ou varejo', 'Outro'];

const FIELDS = [
  ['name', 'Nome'], ['company', 'Empresa'], ['segment', 'Segmento'], ['contact', 'WhatsApp ou e-mail'], ['challenge', 'Principal desafio'],
];

function looksValid(contact) {
  const v = contact.trim();
  if (v.includes('@')) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  return v.replace(/\D/g, '').length >= 10;
}

export default function ContactForm({ source = 'contato' }) {
  const [form, setForm] = useState({ name: '', company: '', segment: '', contact: '', challenge: '', website: '' });
  const [state, setState] = useState('idle'); // idle | sending | done
  const [error, setError] = useState('');
  const [waLink, setWaLink] = useState('');
  const started = useRef(false);

  const onChange = (e) => {
    if (!started.current) { started.current = true; trackEvent('contact_form_start', { form_source: source }); }
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.website) return; // campo-armadilha contra spam
    if (!form.name.trim() || !form.company.trim() || !form.segment || !form.challenge.trim()) {
      setError('Preencha todos os campos para continuarmos.'); trackEvent('contact_form_error', { form_source: source, reason: 'missing' }); return;
    }
    if (!looksValid(form.contact)) {
      setError('Informe um WhatsApp com DDD ou um e-mail válido.'); trackEvent('contact_form_error', { form_source: source, reason: 'contact' }); return;
    }
    setState('sending');
    let sent = false;
    if (LEAD_WEBHOOK) {
      try {
        const { website, ...data } = form;
        const res = await fetch(LEAD_WEBHOOK, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, source, page: window.location.pathname, sent_at: new Date().toISOString() }),
        });
        sent = res.ok;
      } catch { sent = false; }
    }
    if (!sent) {
      const lines = FIELDS.map(([k, l]) => `${l}: ${form[k]}`).join('\n');
      const link = whatsappLink(`Olá! Quero agendar uma conversa estratégica com a Pollo.ag.\n${lines}`);
      window.open(link, '_blank', 'noopener');
      setWaLink(link);
    }
    trackEvent('contact_form_success', { form_source: source, method: sent ? 'webhook' : 'whatsapp' });
    setState('done');
  };

  if (state === 'done') {
    return (
      <div data-testid="contact-form-success" role="status" className="flex flex-col items-center gap-4 py-10 text-center">
        <CheckCircle className="text-brand-cta" size={48} aria-hidden="true" />
        <h3 className="font-sora text-xl font-semibold text-brand-text">{waLink ? 'Falta só enviar pelo WhatsApp.' : 'Recebemos sua mensagem.'}</h3>
        <p className="text-brand-subtle text-sm max-w-sm">
          {waLink ? 'Abrimos uma conversa com seus dados preenchidos. Toque em enviar para concluir.' : 'Vamos responder pelo contato informado para combinar a conversa.'}
        </p>
        {waLink && (
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="bg-brand-cta text-white font-semibold px-6 py-3 rounded-full hover:brightness-125 transition-all">Abrir WhatsApp</a>
        )}
      </div>
    );
  }

  const label = 'block text-sm text-brand-muted mb-1.5';
  return (
    <form data-testid="contact-form" onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label htmlFor="cf-name" className={label}>Nome</label><input id="cf-name" name="name" autoComplete="name" value={form.name} onChange={onChange} required className="input-brand !text-base" /></div>
        <div><label htmlFor="cf-company" className={label}>Empresa</label><input id="cf-company" name="company" autoComplete="organization" value={form.company} onChange={onChange} required className="input-brand !text-base" /></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="cf-segment" className={label}>Segmento</label>
          <select id="cf-segment" name="segment" value={form.segment} onChange={onChange} required className="input-brand !text-base">
            <option value="">Selecione</option>
            {SEGMENTS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div><label htmlFor="cf-contact" className={label}>WhatsApp ou e-mail</label><input id="cf-contact" name="contact" value={form.contact} onChange={onChange} required className="input-brand !text-base" /></div>
      </div>
      <div><label htmlFor="cf-challenge" className={label}>Principal desafio da empresa hoje</label><textarea id="cf-challenge" name="challenge" rows={3} value={form.challenge} onChange={onChange} required className="input-brand !text-base resize-none" /></div>
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="cf-website">Não preencha</label><input id="cf-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
      </div>
      {error && <p role="alert" data-testid="contact-form-error" className="text-[#f28b6b] text-sm">{error}</p>}
      <button type="submit" disabled={state === 'sending'} data-testid="contact-form-submit"
        className="w-full min-h-[48px] bg-brand-cta text-white font-semibold py-3.5 rounded-full hover:brightness-125 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60">
        {state === 'sending' ? <><Loader size={18} className="animate-spin" aria-hidden="true" /> Enviando…</> : CTA_LABEL}
      </button>
      <p className="text-xs text-brand-subtle leading-relaxed">
        Usamos estes dados apenas para responder ao seu pedido de conversa. Não enviamos mensagens de marketing sem a sua autorização.
      </p>
    </form>
  );
}
