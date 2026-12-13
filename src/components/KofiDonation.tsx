import {X} from 'lucide-react';
import {useCallback, useEffect, useRef, useState} from 'react';

export const KOFI_ID = 'U1D02BMLEE';
export const KOFI_URL = `https://ko-fi.com/${KOFI_ID}`;

const INITIAL_DELAY_MS = 2 * 60 * 1000;
const REPEAT_DELAY_MS = 10 * 60 * 1000;

export function KofiCupIcon({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 8.5h12.5v5.8a4.7 4.7 0 0 1-4.7 4.7H8.7A4.7 4.7 0 0 1 4 14.3V8.5Z" />
      <path d="M16.5 9.5h1.8a2.2 2.2 0 0 1 0 4.4h-1.8" />
      <path d="M10.25 15.2c-.9-.8-2.05-1.6-2.05-2.65a1.25 1.25 0 0 1 2.05-.95 1.25 1.25 0 0 1 2.05.95c0 1.05-1.15 1.85-2.05 2.65Z" fill="currentColor" stroke="none" />
      <path d="M7.5 4.5v1.5" />
      <path d="M10.5 3.5v2.5" />
      <path d="M13.5 4.5v1.5" />
    </svg>
  );
}

export function KofiFooterButton() {
  return (
    <a
      href={KOFI_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hacer una donación en Ko-fi"
      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-900 transition-colors duration-150 hover:border-neutral-400 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:border-neutral-800 dark:bg-[#171717] dark:text-neutral-100 dark:hover:border-neutral-600 dark:hover:bg-neutral-800 dark:focus-visible:ring-white whitespace-nowrap shrink-0"
    >
      <KofiCupIcon className="h-4 w-4 shrink-0" />
      <span>Donación</span>
    </a>
  );
}

export function KofiNotification() {
  const [isVisible, setIsVisible] = useState(false);
  const nextShowAtRef = useRef<number>(Date.now() + INITIAL_DELAY_MS);
  const timeoutRef = useRef<number | null>(null);

  const scheduleCheck = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    const remaining = nextShowAtRef.current - Date.now();
    if (remaining <= 0) {
      setIsVisible(true);
      return;
    }

    timeoutRef.current = window.setTimeout(() => {
      setIsVisible(true);
      timeoutRef.current = null;
    }, remaining);
  }, []);

  useEffect(() => {
    if (isVisible) return;

    scheduleCheck();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        scheduleCheck();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [isVisible, scheduleCheck]);

  const handleDismiss = useCallback(() => {
    nextShowAtRef.current = Date.now() + REPEAT_DELAY_MS;
    setIsVisible(false);
  }, []);

  if (!isVisible) return null;

  return (
    <aside
      role="region"
      aria-label="Aviso de donación"
      className="fixed inset-x-3 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 rounded-2xl border border-neutral-200 bg-white/95 p-4 shadow-xl backdrop-blur-md dark:border-neutral-800 dark:bg-[#171717]/95 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[348px]"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950">
          <KofiCupIcon className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold tracking-tight text-neutral-950 dark:text-white">
            Apoya el proyecto en Ko-fi
          </p>
          <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
            Si te resulta útil la Suite de aplicaciones by XivIoT, puedes invitar a un café para seguir mejorándola.
          </p>

          <div className="mt-3 flex items-center gap-2">
            <a
              href={KOFI_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleDismiss}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:ring-white whitespace-nowrap"
            >
              <KofiCupIcon className="h-3.5 w-3.5 shrink-0" />
              <span>Donación</span>
            </a>

            <button
              type="button"
              onClick={handleDismiss}
              className="min-h-[44px] rounded-xl border border-neutral-200 px-3.5 py-2 text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white dark:focus-visible:ring-white whitespace-nowrap"
            >
              Ahora no
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Cerrar notificación de donación"
          className="-mt-1 -mr-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:text-neutral-500 dark:hover:bg-neutral-800 dark:hover:text-white dark:focus-visible:ring-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
