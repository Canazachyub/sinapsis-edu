import { MessageCircle } from 'lucide-react';
import { config } from '@/config';

interface Props {
  message?: string;
  className?: string;
  label?: string;
}

export function WhatsAppButton({ message, className = '', label = 'Coordinar por WhatsApp' }: Props) {
  const text = encodeURIComponent(message ?? 'Hola, quisiera más información sobre SINAPSIS EDU.');
  const href = `https://wa.me/${config.whatsappNumber}?text=${text}`;

  return (
    <a href={href} target="_blank" rel="noreferrer" className={`btn-whatsapp ${className}`}>
      <MessageCircle className="w-5 h-5" aria-hidden /> {label}
    </a>
  );
}

/** Botón flotante fijo, abajo a la derecha. */
export function WhatsAppFloating({ message }: { message?: string }) {
  const text = encodeURIComponent(message ?? 'Hola, necesito ayuda con SINAPSIS EDU.');
  const href = `https://wa.me/${config.whatsappNumber}?text=${text}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="¿Te ayudamos? Escríbenos por WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2"
    >
      <span className="hidden rounded-full bg-white px-3.5 py-2 text-[13.5px] font-semibold text-ink shadow-card-hover ring-1 ring-line sm:block">
        ¿Te ayudamos a elegir?
      </span>
      <span className="pulso relative isolate inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-card-hover transition-transform group-hover:scale-105">
        <MessageCircle className="h-7 w-7" aria-hidden />
      </span>
    </a>
  );
}
