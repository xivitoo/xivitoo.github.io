import type {AppId} from '../data/apps';

export function AppIcon({id}: {id: AppId}) {
  switch (id) {
    case 'radio':
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
          <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.4" />
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.4" />
          <path d="M19.1 4.9C23 8.8 23 15.2 19.1 19.1" />
          <path d="M12 14v6" />
          <path d="M9.5 20h5" />
        </svg>
      );

    case 'rito':
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3c.5 3-2 4.8-2 7.5a3.5 3.5 0 0 0 7 0c0-1.5-.8-3-2-4.2" />
          <path d="M12 3C8.5 5.6 6.5 9.1 6.5 12.2a5.5 5.5 0 0 0 11 0c0-3.2-1.8-6.4-5.5-9.2Z" />
          <path d="M6 20.5h12" />
          <path d="M9 17.5h6" />
        </svg>
      );

    case 'combustible':
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 20V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14" />
          <path d="M3 20h12" />
          <rect x="6.5" y="7" width="5" height="3.5" rx="0.75" />
          <path d="M14 9.5h2.2a1.8 1.8 0 0 1 1.8 1.8V16a1.75 1.75 0 0 0 3.5 0V9.2l-2.5-2.5" />
          <path d="M9 13.5c.8 1.1 1.5 2 1.5 2.8a1.5 1.5 0 0 1-3 0c0-.8.7-1.7 1.5-2.8Z" />
        </svg>
      );

    case 'transporte':
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="5" y="3.5" width="14" height="13.5" rx="3" />
          <path d="M5 11.5h14" />
          <path d="M9 3.5V1.8h6v1.7" />
          <circle cx="8.5" cy="14.2" r="0.85" fill="currentColor" stroke="none" />
          <circle cx="15.5" cy="14.2" r="0.85" fill="currentColor" stroke="none" />
          <path d="M7.5 17 5.5 21" />
          <path d="M16.5 17 18.5 21" />
          <path d="M4 21h16" />
        </svg>
      );

    case 'prospecto':
      return (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 3.5h7.5L19 8v12.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20.5V5A1.5 1.5 0 0 1 6.5 3.5Z" />
          <path d="M14 3.5V8h4.5" />
          <path d="M12 11v5" />
          <path d="M9.5 13.5h5" />
          <path d="M8.5 18.5h7" />
        </svg>
      );
  }
}

export function AppCornerPattern({id}: {id: AppId}) {
  switch (id) {
    case 'radio':
      return (
        <svg
          className="pointer-events-none absolute -right-6 -bottom-6 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="120" cy="120" r="24" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="120" cy="120" r="46" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="120" cy="120" r="68" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="120" cy="120" r="90" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'rito':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <rect x="44" y="114" width="96" height="12" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="64" y="92" width="76" height="12" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="84" y="70" width="56" height="12" rx="6" stroke="currentColor" strokeWidth="1.5" />
          <rect x="104" y="48" width="36" height="12" rx="6" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'combustible':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <path d="M35 145 L145 35" stroke="currentColor" strokeWidth="1.5" />
          <path d="M60 145 L145 60" stroke="currentColor" strokeWidth="1.5" />
          <path d="M85 145 L145 85" stroke="currentColor" strokeWidth="1.5" />
          <path d="M110 145 L145 110" stroke="currentColor" strokeWidth="1.5" />
          <path d="M116 68c8 11 14 20 14 27a14 14 0 0 1-28 0c0-7 6-16 14-27Z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'transporte':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <path d="M25 132 H150" stroke="currentColor" strokeWidth="1.5" />
          <path d="M45 112 H150" stroke="currentColor" strokeWidth="1.5" />
          <path d="M65 92 H150" stroke="currentColor" strokeWidth="1.5" />
          <path d="M85 72 H150" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="85" cy="92" r="5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="115" cy="112" r="5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="65" cy="132" r="5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'prospecto':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <path d="M108 54v52" stroke="currentColor" strokeWidth="1.5" />
          <path d="M82 80h52" stroke="currentColor" strokeWidth="1.5" />
          <rect x="66" y="42" width="84" height="84" rx="16" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="54" cy="114" r="3" fill="currentColor" />
          <circle cx="54" cy="130" r="3" fill="currentColor" />
          <circle cx="70" cy="130" r="3" fill="currentColor" />
        </svg>
      );
  }
}
