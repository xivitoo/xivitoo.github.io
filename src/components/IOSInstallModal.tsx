import {Share, SquarePlus, X} from 'lucide-react';
import {useEffect} from 'react';
import {BRAND_LOGO_SRC} from './Header';

interface IOSInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function IOSInstallModal({isOpen, onClose}: IOSInstallModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ios-install-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-md dark:bg-black/65"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl dark:border-neutral-800 dark:bg-[#171717]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-xl text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white dark:focus-visible:ring-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <img
          src={BRAND_LOGO_SRC}
          alt="Suite de aplicaciones by XivIoT"
          width={48}
          height={48}
          className="h-12 w-12 rounded-xl bg-[#1c1c1c] object-cover ring-1 ring-black/10 dark:ring-white/15"
          referrerPolicy="no-referrer"
        />

        <h2
          id="ios-install-title"
          className="mt-4 text-lg font-bold tracking-tight text-neutral-950 dark:text-white"
        >
          Instalar en iPhone o iPad
        </h2>
        <p className="mt-1.5 text-sm text-neutral-500 dark:text-neutral-400">
          Añade la suite a tu pantalla de inicio desde Safari:
        </p>

        <ol className="mt-4 space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
          <li className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-white">
              <Share className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              Pulsa el botón <strong className="font-semibold">Compartir</strong> en la barra de Safari.
            </span>
          </li>
          <li className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-white">
              <SquarePlus className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              Selecciona <strong className="font-semibold">Añadir a la pantalla de inicio</strong>.
            </span>
          </li>
        </ol>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 min-h-[44px] w-full rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:ring-white"
        >
          Entendido
        </button>
      </div>
    </div>
  );
}
