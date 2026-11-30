import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock, PackageCheck } from 'lucide-react';
import type { PlataformaCardData } from '@/components/PlataformaCard';

/**
 * Combos de banqueo (filas de la hoja Plataformas con la columna "incluye").
 * El precio tachado es la suma de los precios normales de lo incluido; lo calcula el backend.
 */

const CORTO: Record<string, string> = {
  enam: 'ENAM', encib: 'ENCIB', encaps: 'ENCAPS', rm: 'Residentado', essalud: 'EsSalud',
  biblioteca: 'Biblioteca', anatomia: 'Anatomía', cb: 'Ciencias Básicas',
};

function duracion(dias: number) {
  if (dias >= 360) return '1 año';
  return `${dias} días`;
}

export function precioCombo(c: PlataformaCardData) {
  const hay = typeof c.precio_promocional === 'number' && c.precio_promocional > 0 && c.precio_promocional < c.precio;
  const actual = hay ? c.precio_promocional! : c.precio;
  const ahorro = Math.max(0, c.precio - actual);
  return { actual, antes: hay ? c.precio : null, ahorro, pct: c.precio > 0 ? Math.round((ahorro / c.precio) * 100) : 0 };
}

export function ComboCard({ c, destacado, todas }: { c: PlataformaCardData; destacado: boolean; todas: PlataformaCardData[] }) {
  const { actual, antes, ahorro, pct } = precioCombo(c);
  return (
    <article
      className={`relative flex flex-col rounded-3xl p-6 ${
        destacado
          ? 'bg-jungle-900 text-white shadow-mock-dark ring-2 ring-lime-400'
          : 'border border-line bg-white shadow-card'
      }`}
    >
      {destacado && (
        <span className="absolute -top-3 left-6 rounded-full bg-lime-400 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-jungle-900">
          Mayor ahorro
        </span>
      )}
      <div className="flex items-start justify-between gap-3">
        <h3 className={`text-xl leading-tight ${destacado ? '!text-white' : ''}`}>{c.nombre.split(':')[0]}</h3>
        {pct > 0 && (
          <span className="shrink-0 rounded-full bg-wrong px-2.5 py-1 text-[12px] font-extrabold text-white">−{pct} %</span>
        )}
      </div>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Incluye">
        {(c.incluye ?? []).map((s) => (
          <li
            key={s}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12.5px] font-semibold ${
              destacado ? 'bg-white/10 text-white' : 'bg-jungle-50 text-jungle-800'
            }`}
          >
            <Check className="h-3.5 w-3.5" aria-hidden /> {CORTO[s] ?? todas.find((p) => p.slug === s)?.nombre ?? s}
          </li>
        ))}
      </ul>

      <p className={`mt-4 flex-1 text-[14px] leading-relaxed ${destacado ? 'text-white/70' : 'text-muted'}`}>{c.descripcion}</p>

      <div className={`mt-5 border-t pt-4 ${destacado ? 'border-white/10' : 'border-line'}`}>
        {antes !== null && (
          <span className={`tabular text-base line-through decoration-wrong/70 ${destacado ? 'text-white/50' : 'text-subtle'}`}>
            S/ {antes}
          </span>
        )}
        <div className="flex items-baseline gap-2">
          <span className={`tabular font-display text-[36px] font-extrabold leading-none ${destacado ? 'text-lime-400' : 'text-ink'}`}>
            S/ {actual}
          </span>
          <span className={`inline-flex items-center gap-1 text-sm ${destacado ? 'text-white/60' : 'text-muted'}`}>
            <Clock className="h-3.5 w-3.5" aria-hidden /> {duracion(c.duracion_dias)}
          </span>
        </div>
        {ahorro > 0 && (
          <p className={`mt-1 text-[13.5px] font-bold ${destacado ? 'text-lime-400' : 'text-correct'}`}>
            Ahorras S/ {ahorro} frente a comprarlos por separado
          </p>
        )}
      </div>

      <div className="mt-5 grid grid-cols-[1fr_auto] items-center gap-3">
        <Link to={`/compra/${c.slug}`} className={destacado ? 'btn-spark w-full justify-center' : 'btn-primary w-full'}>
          Comprar combo
        </Link>
        <Link
          to={`/plataforma/${c.slug}`}
          className={`inline-flex min-h-[44px] items-center gap-1 px-2 text-[14px] font-semibold ${
            destacado ? 'text-white/80 hover:text-white' : 'text-jungle-600 hover:text-jungle-800'
          }`}
        >
          Detalles <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

export function SeccionCombos({ combos, todas }: { combos: PlataformaCardData[]; todas: PlataformaCardData[] }) {
  if (!combos.length) return null;
  const mayor = combos.reduce((a, b) => (precioCombo(b).ahorro > precioCombo(a).ahorro ? b : a));
  return (
    <div className="mt-12">
      <div className="flex items-center gap-2">
        <PackageCheck className="h-5 w-5 text-jungle-600" aria-hidden />
        <p className="font-display text-xl font-bold text-ink">Combos: más banqueos, un solo pago</p>
      </div>
      <p className="mt-1 text-[15px] text-muted">Cada examen del combo se activa con tu misma cuenta, al instante.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {combos.map((c) => (
          <ComboCard key={c.slug} c={c} destacado={c.slug === mayor.slug} todas={todas} />
        ))}
      </div>
    </div>
  );
}
