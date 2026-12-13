import {Download, MessageSquarePlus, Moon, Sun, UserPen} from 'lucide-react';
import type {Theme} from '../hooks/useTheme';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenNameModal: () => void;
  hasName: boolean;
  canInstallPWA: boolean;
  onInstallPWA: () => void;
  onJumpToFeedback: () => void;
}

export const BRAND_LOGO_SRC =
  '/assets/aistudio/Black_White_Minimalist_SImple_Fashion_Store_Logo_7ceaecad.png';

export function Header({
  theme,
  onToggleTheme,
  onOpenNameModal,
  hasName,
  canInstallPWA,
  onInstallPWA,
  onJumpToFeedback,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-neutral-100/85 backdrop-blur-md dark:border-neutral-800/80 dark:bg-[#0f0f0f]/85">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8">
        <a
          href="/"
          className="flex min-w-0 items-center gap-2.5 sm:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white rounded-xl"
        >
          <img
            src={BRAND_LOGO_SRC}
            alt="Suite de aplicaciones by XivIoT"
            width={44}
            height={44}
            className="h-9 w-9 shrink-0 rounded-xl bg-[#1c1c1c] object-cover ring-1 ring-black/10 dark:ring-white/15 sm:h-11 sm:w-11"
            referrerPolicy="no-referrer"
          />
          <span className="line-clamp-2 text-[13px] font-semibold leading-tight tracking-tight text-neutral-950 dark:text-neutral-50 sm:line-clamp-none sm:truncate sm:text-lg sm:leading-normal">
            Suite de aplicaciones <span className="whitespace-nowrap">by XivIoT</span>
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onJumpToFeedback}
            aria-label="Sugerencias, errores y mejoras"
            title="Sugerencias, errores y mejoras"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-neutral-800 ring-1 ring-black/10 backdrop-blur-md transition-colors duration-150 hover:bg-neutral-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:bg-[#171717]/80 dark:text-neutral-200 dark:ring-white/15 dark:hover:bg-neutral-800 dark:focus-visible:ring-white sm:h-11 sm:w-11"
          >
            <MessageSquarePlus className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenNameModal}
            aria-label={hasName ? 'Cambiar tu nombre' : 'Configurar tu nombre'}
            title={hasName ? 'Cambiar nombre' : 'Configurar nombre'}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-neutral-800 ring-1 ring-black/10 backdrop-blur-md transition-colors duration-150 hover:bg-neutral-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:bg-[#171717]/80 dark:text-neutral-200 dark:ring-white/15 dark:hover:bg-neutral-800 dark:focus-visible:ring-white sm:h-11 sm:w-11"
          >
            <UserPen className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-neutral-800 ring-1 ring-black/10 backdrop-blur-md transition-colors duration-150 hover:bg-neutral-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:bg-[#171717]/80 dark:text-neutral-200 dark:ring-white/15 dark:hover:bg-neutral-800 dark:focus-visible:ring-white sm:h-11 sm:w-11"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>

          {canInstallPWA && (
            <button
              type="button"
              onClick={onInstallPWA}
              aria-label="Instalar aplicación"
              title="Instalar en el dispositivo"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-neutral-800 ring-1 ring-black/10 backdrop-blur-md transition-colors duration-150 hover:bg-neutral-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:bg-[#171717]/80 dark:text-neutral-200 dark:ring-white/15 dark:hover:bg-neutral-800 dark:focus-visible:ring-white sm:h-11 sm:w-11"
            >
              <Download className="h-[18px] w-[18px]" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
