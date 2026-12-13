import {ArrowUpRight, Star} from 'lucide-react';
import type {AppId, SuiteApp} from '../data/apps';
import {AppCornerPattern, AppIcon} from './AppGraphics';

interface AppCardProps {
  app: SuiteApp;
  isPinned: boolean;
  isLastUsed: boolean;
  onTogglePin: (id: AppId) => void;
  onLaunch: (id: AppId) => void;
}

export function AppCard({
  app,
  isPinned,
  isLastUsed,
  onTogglePin,
  onLaunch,
}: AppCardProps) {
  return (
    <article className="group relative flex min-h-[164px] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-400 dark:border-neutral-800 dark:bg-[#171717] dark:hover:border-neutral-600 sm:min-h-[196px] sm:p-5">
      <a
        href={app.url}
        onClick={() => onLaunch(app.id)}
        aria-label={`Abrir ${app.name}`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-950 dark:focus-visible:ring-white"
      />

      <AppCornerPattern id={app.id} />

      <div className="pointer-events-none relative flex items-start justify-between gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neutral-950 text-white transition-transform duration-200 group-hover:scale-[1.03] dark:bg-white dark:text-neutral-950 sm:h-12 sm:w-12">
          <AppIcon id={app.id} />
        </div>

        <div className="pointer-events-auto relative z-20 flex items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePin(app.id);
            }}
            aria-label={isPinned ? `Desfijar ${app.name}` : `Fijar ${app.name}`}
            aria-pressed={isPinned}
            title={isPinned ? 'Quitar de fijadas' : 'Fijar aplicación'}
            className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white ${
              isPinned
                ? 'text-neutral-950 hover:bg-neutral-100 dark:text-white dark:hover:bg-neutral-800'
                : 'text-neutral-400 hover:bg-neutral-100 hover:text-neutral-800 dark:text-neutral-500 dark:hover:bg-neutral-800 dark:hover:text-neutral-200'
            }`}
          >
            <Star
              className="h-[18px] w-[18px]"
              fill={isPinned ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>

          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.stopPropagation();
              onLaunch(app.id);
            }}
            aria-label={`Abrir ${app.name} en una pestaña nueva`}
            title="Abrir en nueva pestaña"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-neutral-400 transition-colors duration-150 hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:text-neutral-500 dark:hover:bg-neutral-800 dark:hover:text-white dark:focus-visible:ring-white"
          >
            <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="pointer-events-none relative mt-4 sm:mt-5">
        <h2 className="text-base font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
          {app.name}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {app.description}
        </p>
      </div>

      <div className="pointer-events-none relative mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400 sm:mt-5">
        <span>{app.category}</span>
        <span aria-hidden="true">·</span>
        <span className="font-mono tabular-nums text-neutral-700 dark:text-neutral-300">
          {app.route}
        </span>
        {isLastUsed && (
          <>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-neutral-800 dark:text-neutral-200">
              Reciente
            </span>
          </>
        )}
      </div>
    </article>
  );
}
