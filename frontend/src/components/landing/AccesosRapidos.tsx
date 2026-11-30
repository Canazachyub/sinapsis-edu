import { Link } from 'react-router-dom';
import { LogIn, MessageCircle, Microscope, PackageCheck, Stethoscope, Timer, type LucideIcon } from 'lucide-react';
import { ScrollLink } from '@/components/ScrollLink';
import { simulacroHref } from '@/config';
import { WHATSAPP } from '@/config/pago';

/**
 * Mosaico de accesos rápidos: 6 baldosas en degradado escalonado del verde de marca al lima.
 * Al pasar el mouse suben y dejan una sombra sólida lima (ver .tile-acceso en globals.css).
 */

type Destino = { href: string } | { to: string } | { scroll: string };

const TILES: Array<{ Icon: LucideIcon; titulo: string; sub: string; destino: Destino; bg: string; claro?: boolean }> = [
  { Icon: Timer, titulo: 'Simulacro gratis', sub: 'Mide tu nivel hoy', destino: { href: simulacroHref() ?? '#' }, bg: '#10312D' },
  { Icon: PackageCheck, titulo: 'Combos', sub: 'Varios banqueos, un pago', destino: { scroll: 'plataformas' }, bg: '#15403A' },
  { Icon: Stethoscope, titulo: 'Banqueo ENAM', sub: 'Exámenes ya tomados', destino: { to: '/plataforma/enam' }, bg: '#1B5048' },
  { Icon: Microscope, titulo: 'Banqueo ENCIB', sub: 'Ciencias básicas', destino: { to: '/plataforma/encib' }, bg: '#236158' },
  { Icon: LogIn, titulo: 'Mi cuenta', sub: 'Entra a tu banqueo', destino: { to: '/login' }, bg: '#2D7366' },
  {
    Icon: MessageCircle, titulo: 'WhatsApp', sub: 'Te ayudamos a elegir', bg: '#C2E476', claro: true,
    destino: { href: `https://wa.me/${WHATSAPP.numero}?text=${encodeURIComponent('Hola, quiero ayuda para elegir mi plataforma en SINAPSIS EDU')}` },
  },
];

export function AccesosRapidos() {
  return (
    <section aria-label="Accesos rápidos" className="bg-white">
      <div className="container-x py-12 md:py-16">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {TILES.map(({ Icon, titulo, sub, destino, bg, claro }, i) => {
            const cls = `tile-acceso flex h-full min-h-[132px] flex-col justify-between rounded-2xl p-4 outline-none ${
              claro ? 'text-jungle-900' : 'text-white'
            }`;
            const contenido = (
              <>
                <Icon className={`h-7 w-7 ${claro ? 'text-jungle-900' : 'text-lime-400'}`} aria-hidden />
                <span>
                  <span className="block font-display text-[17px] font-extrabold leading-tight">{titulo}</span>
                  <span className={`mt-0.5 block text-[13px] ${claro ? 'text-jungle-900/75' : 'text-white/70'}`}>{sub}</span>
                </span>
              </>
            );
            const style = { backgroundColor: bg };
            return (
              <li key={titulo} data-reveal={i * 70}>
                {'href' in destino ? (
                  <a href={destino.href} className={cls} style={style}
                    {...(destino.href.startsWith('https://wa.me') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    {contenido}
                  </a>
                ) : 'to' in destino ? (
                  <Link to={destino.to} className={cls} style={style}>{contenido}</Link>
                ) : (
                  <ScrollLink to={destino.scroll} className={`${cls} cursor-pointer`} style={style}>{contenido}</ScrollLink>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
