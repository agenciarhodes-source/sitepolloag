import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { CTA_URL } from '@/seo/config';
import { CTA_LABEL, CAPABILITIES } from '@/content/site';

const MAIN = [
  { label: 'Consultoria', path: '/consultoria' },
  { label: 'Flip OS', path: '/flip-os' },
  { label: 'Como trabalhamos', path: '/metodo' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solOpen, setSolOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setSolOpen(false); }, [location.pathname]);

  useEffect(() => {
    const onDown = (e) => { if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setSolOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setSolOpen(false); setMobileOpen(false); } };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, []);

  return (
    <nav data-testid="navbar" aria-label="Principal"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || mobileOpen ? 'bg-[#160907]/95 backdrop-blur-xl border-b border-[#3A231D]' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-16 md:h-20 gap-6">
          <Link to="/" data-testid="nav-logo" className="flex items-center shrink-0" aria-label="Pollo.ag, página inicial">
            <span className="font-sora font-bold text-2xl"><span className="text-white">pollo</span><span className="gradient-text">.ag</span></span>
          </Link>

          <div className="hidden lg:flex items-center gap-7">
            {MAIN.map((m) => <NavLink key={m.path} to={m.path}>{m.label}</NavLink>)}
            <div className="relative" ref={dropdownRef}>
              <button type="button" data-testid="nav-solucoes-btn" aria-expanded={solOpen} aria-controls="menu-solucoes"
                onClick={() => setSolOpen(!solOpen)}
                className={`flex items-center gap-1 text-sm font-medium transition-colors ${location.pathname === '/solucoes' ? 'text-brand-cta' : 'text-brand-muted hover:text-brand-cta'}`}>
                Soluções <ChevronDown size={14} className={`transition-transform duration-200 ${solOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              <AnimatePresence>
                {solOpen && (
                  <motion.div id="menu-solucoes" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-72 bg-[#1E0D0A] border border-[#3A231D] rounded-xl shadow-2xl overflow-hidden">
                    <div className="p-2">
                      <Link to="/solucoes" className="flex flex-col px-3 py-2.5 rounded-lg hover:bg-[#24110E] transition-colors">
                        <span className="text-sm font-medium text-brand-cta">Todas as soluções</span>
                        <span className="text-xs text-brand-subtle mt-0.5">Por problema e por segmento</span>
                      </Link>
                      <div className="border-t border-[#3A231D] my-2" />
                      <p className="text-xs font-semibold text-brand-subtle px-3 py-1.5">Competências especializadas</p>
                      {CAPABILITIES.map((c) => (
                        <Link key={c.to} to={c.to} className="block px-3 py-2 rounded-lg text-sm text-brand-text hover:bg-[#24110E] transition-colors">{c.title}</Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <NavLink to="/sobre">Sobre</NavLink>
          </div>

          <div className="flex items-center gap-3">
            <a href={CTA_URL} target="_blank" rel="noopener noreferrer" data-testid="nav-cta-btn"
              className="hidden lg:inline-flex items-center bg-brand-cta text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:brightness-125 transition-all duration-300 shadow-[0_0_20px_rgba(202,110,35,0.25)] whitespace-nowrap">
              {CTA_LABEL}
            </a>
            <button type="button" data-testid="mobile-menu-toggle" onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={mobileOpen}
              className="lg:hidden text-brand-text p-2.5 -mr-2.5">
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#1E0D0A] border-t border-[#3A231D] overflow-hidden">
            <div className="px-6 py-4 flex flex-col">
              {[{ label: 'Início', path: '/' }, ...MAIN, { label: 'Soluções', path: '/solucoes' }, { label: 'Sobre', path: '/sobre' }, { label: 'Contato', path: '/contato' }].map((item) => (
                <Link key={item.path} to={item.path} className="py-3 text-brand-muted hover:text-brand-cta transition-colors border-b border-[#3A231D] text-base font-medium">{item.label}</Link>
              ))}
              <a href={CTA_URL} target="_blank" rel="noopener noreferrer" data-testid="mobile-cta-btn"
                className="mt-5 w-full text-center bg-brand-cta text-white font-semibold py-3.5 rounded-full hover:brightness-125 transition-all">{CTA_LABEL}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function NavLink({ to, children }) {
  const { pathname } = useLocation();
  const active = pathname === to;
  return (
    <Link to={to} aria-current={active ? 'page' : undefined}
      className={`text-sm font-medium transition-colors ${active ? 'text-brand-cta' : 'text-brand-muted hover:text-brand-cta'}`}>
      {children}
    </Link>
  );
}
