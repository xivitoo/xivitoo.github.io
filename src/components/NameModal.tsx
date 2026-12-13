import {X} from 'lucide-react';
import {useEffect, useRef, useState, type FormEvent} from 'react';
import {BRAND_LOGO_SRC} from './Header';

interface NameModalProps {
  isOpen: boolean;
  isFirstVisit: boolean;
  initialName: string;
  onSave: (name: string) => void;
  onSkip: () => void;
  onClose: () => void;
}

export function NameModal({
  isOpen,
  isFirstVisit,
  initialName,
  onSave,
  onSkip,
  onClose,
}: NameModalProps) {
  const [value, setValue] = useState(initialName);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setValue(initialName);
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, initialName]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isFirstVisit) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isFirstVisit, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) {
      onSave(trimmed);
    } else {
      onSkip();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="name-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-md dark:bg-black/65"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isFirstVisit) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl dark:border-neutral-800 dark:bg-[#171717] sm:p-7">
        {!isFirstVisit && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-xl text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white dark:focus-visible:ring-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <div className="flex flex-col items-start">
          <img
            src={BRAND_LOGO_SRC}
            alt="Suite de aplicaciones by XivIoT"
            width={56}
            height={56}
            className="h-14 w-14 rounded-2xl bg-[#1c1c1c] object-cover ring-1 ring-black/10 dark:ring-white/15"
            referrerPolicy="no-referrer"
          />

          <h2
            id="name-modal-title"
            className="mt-5 text-xl font-bold tracking-tight text-neutral-950 dark:text-white"
          >
            ¿Cómo te llamas?
          </h2>
          <p className="mt-1.5 text-sm text-neutral-500 dark:text-neutral-400">
            Personaliza el saludo de tu suite en este dispositivo.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="user-name-input" className="sr-only">
              Tu nombre
            </label>
            <input
              ref={inputRef}
              id="user-name-input"
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              maxLength={40}
              autoComplete="given-name"
              placeholder="Escribe tu nombre..."
              className="min-h-[46px] w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-sm text-neutral-950 placeholder:text-neutral-400 transition-colors focus:border-neutral-950 focus:bg-white focus:outline-none dark:border-neutral-800 dark:bg-[#0f0f0f] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white dark:focus:bg-[#1c1c1c]"
            />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row-reverse">
            <button
              type="submit"
              className="min-h-[44px] w-full rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:ring-white dark:focus-visible:ring-offset-[#171717] sm:w-auto sm:flex-1"
            >
              Continuar
            </button>
            <button
              type="button"
              onClick={onSkip}
              className="min-h-[44px] w-full rounded-xl border border-neutral-200 bg-transparent px-4 py-2.5 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white dark:focus-visible:ring-white sm:w-auto"
            >
              {isFirstVisit ? 'Omitir' : 'Usar sin nombre'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
