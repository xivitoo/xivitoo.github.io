import {Pencil} from 'lucide-react';
import {useEffect, useState} from 'react';
import {BRAND_LOGO_SRC} from './Header';

interface WelcomeSectionProps {
  userName: string;
  onEditName: () => void;
}

function getGreetingForHour(hour: number): string {
  if (hour >= 6 && hour <= 12) return 'Buenos días';
  if (hour >= 13 && hour <= 20) return 'Buenas tardes';
  return 'Buenas noches';
}

export function WelcomeSection({userName, onEditName}: WelcomeSectionProps) {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const greeting = getGreetingForHour(now.getHours());

  const formattedDate = new Intl.DateTimeFormat('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);

  const formattedTime = new Intl.DateTimeFormat('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const cleanName = userName.trim();

  return (
    <section
      aria-label="Bienvenida"
      className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-7 dark:border-neutral-800 dark:bg-[#171717]"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-3xl [text-wrap:balance]">
            {cleanName ? (
              <>
                {greeting},{' '}
                <button
                  type="button"
                  onClick={onEditName}
                  title="Cambiar tu nombre"
                  className="inline-flex items-center gap-1.5 rounded-lg underline decoration-neutral-300 decoration-2 underline-offset-4 transition-colors hover:decoration-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:decoration-neutral-700 dark:hover:decoration-white dark:focus-visible:ring-white"
                >
                  <span>{cleanName}</span>
                </button>
              </>
            ) : (
              greeting
            )}
          </h1>

          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400 sm:mt-2.5 sm:gap-x-2.5 sm:text-sm">
            <span className="capitalize">{formattedDate}</span>
            <span aria-hidden="true">·</span>
            <time
              dateTime={now.toISOString()}
              className="font-mono text-xs font-medium tracking-tight text-neutral-700 tabular-nums dark:text-neutral-300 sm:text-sm"
            >
              {formattedTime}
            </time>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onEditName}
              className="inline-flex min-h-[32px] items-center gap-1 text-xs font-medium text-neutral-600 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:text-neutral-400 dark:decoration-neutral-700 dark:hover:text-white dark:hover:decoration-white dark:focus-visible:ring-white"
            >
              <Pencil className="h-3 w-3" aria-hidden="true" />
              <span>{cleanName ? 'Editar nombre' : 'Añadir tu nombre'}</span>
            </button>
          </div>
        </div>

        <div className="hidden shrink-0 items-center sm:flex">
          <img
            src={BRAND_LOGO_SRC}
            alt="Suite de aplicaciones by XivIoT"
            width={64}
            height={64}
            className="h-16 w-16 rounded-2xl bg-[#1c1c1c] object-cover ring-1 ring-black/10 dark:ring-white/15"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  );
}
