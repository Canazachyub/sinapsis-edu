import { Link } from 'react-router-dom';
import { ArrowRight, Zap } from 'lucide-react';
import { WHATSAPP } from '@/config/pago';
import { useCampana, useCuentaRegresiva } from '@/hooks/useCampana';

const dos = (n: number) => String(n).padStart(2, '0');

function Reloj({ fin }: { fin: string }) {
  const t = useCuentaRegresiva(fin);
  if (t.terminado) return null;
  const bloques = [
    ...(t.d > 0 ? [{ v: String(t.d), l: 'd' }] : []),
    { v: dos(t.h), l: 'h' },
    { v: dos(t.m), l: 'm' },
    { v: dos(t.s), l: 's' },
  ];
  return (
    <span className="inline-flex items-center gap-1" aria-label="Tiempo restante de la oferta">
      {bloques.map((b) => (
        <span key={b.l} className="tabular rounded-md bg-white/10 px-1.5 py-0.5 font-semibold text-white">
          {b.v}<span className="text-white/60">{b.l}</span>
        </span>
      ))}
    </span>
  );
}

export function PromoBanner() {
  const campana = useCampana();

  if (campana) {
    return (
      <div className="relative z-50 bg-gradient-to-r from-ink via-jungle-900 to-ink text-white">
        <div className="container-x flex min-h-[44px] flex-wrap items-center justify-center gap-x-4 gap-y-1.5 py-2 text-[13.5px]">
          <span className="inline-flex items-center gap-2">
            <Zap className="h-4 w-4 fill-lime-400 text-lime-400" aria-hidden />
            <span className="font-display font-extrabold uppercase tracking-wider text-lime-400">{campana.nombre}</span>
            <span className="rounded-full bg-lime-400 px-2 py-0.5 text-[12px] font-extrabold text-ink">
              -{campana.descuento_pct}%
            </span>
          </span>
          {campana.mensaje && <span className="hidden text-white/80 sm:inline">{campana.mensaje}</span>}
          <span className="inline-flex items-center gap-2 text-white/70">
            Termina en <Reloj fin={campana.fin} />
          </span>
          <Link
            to="/"
            state={{ scrollTo: 'plataformas' }}
            className="inline-flex items-center gap-1 font-semibold text-white underline decoration-lime-400/50 underline-offset-4 hover:decoration-lime-400"
          >
            Aprovechar <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    );
  }

  return <Marquesina />;
}

/** Avisos en bucle (se pausa al pasar el mouse). Solo datos que el sitio ya respalda. */
const AVISOS: Array<{ t: string; to?: string; ext?: string }> = [
  { t: 'Combos de banqueo con precio rebajado', to: 'plataformas' },
  { t: 'Simulacro gratis, sin tarjeta' },
  { t: '15 000+ preguntas de exámenes ya tomados' },
  { t: 'Archivo actualizado hasta 2026' },
  { t: 'Paga con Yape o tarjeta y entras al instante', to: 'plataformas' },
  {
    t: '¿Dudas? Escríbenos por WhatsApp',
    ext: `https://wa.me/${WHATSAPP.numero}?text=${encodeURIComponent('Hola, quiero más información sobre SINAPSIS EDU')}`,
  },
];

function Aviso({ a, copia }: { a: (typeof AVISOS)[number]; copia: boolean }) {
  const cls = 'inline-flex items-center gap-2 whitespace-nowrap px-6 italic';
  const tab = copia ? { tabIndex: -1 } : {};
  const punto = <Zap className="h-3.5 w-3.5 shrink-0 fill-lime-400 text-lime-400" aria-hidden />;
  if (a.to) {
    return (
      <Link to="/" state={{ scrollTo: a.to }} className={`${cls} hover:text-lime-400`} {...tab}>
        {punto} {a.t} <ArrowRight className="h-3 w-3" aria-hidden />
      </Link>
    );
  }
  if (a.ext) {
    return (
      <a href={a.ext} target="_blank" rel="noreferrer" className={`${cls} hover:text-lime-400`} {...tab}>
        {punto} {a.t} <ArrowRight className="h-3 w-3" aria-hidden />
      </a>
    );
  }
  return <span className={cls}>{punto} {a.t}</span>;
}

function Marquesina() {
  return (
    <div className="marquesina relative z-50 overflow-hidden bg-jungle-900 text-white" aria-label="Novedades">
      <div className="marquesina-pista flex w-max py-2.5 text-[13.5px] font-semibold">
        {/* Dos copias para que el bucle no tenga corte. La segunda la ignoran los lectores de pantalla. */}
        {[0, 1].map((copia) => (
          <div key={copia} className="flex" aria-hidden={copia === 1 || undefined}>
            {AVISOS.map((a) => <Aviso key={a.t} a={a} copia={copia === 1} />)}
          </div>
        ))}
      </div>
    </div>
  );
}
