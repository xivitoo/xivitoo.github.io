import type {AppId} from '../data/apps';

export function AppIcon({id}: {id: AppId}) {
  switch (id) {
    case 'radio':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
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
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
          <path d="M8 3v3.5" />
          <path d="M16 3v3.5" />
          <path d="M3.5 9.5h17" />
          <path d="M8 16.5v-2.2" />
          <path d="M12 16.5v-4.2" />
          <path d="M16 16.5v-3.2" />
        </svg>
      );

    case 'combustible':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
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
          width="24"
          height="24"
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
          width="24"
          height="24"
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

    case 'juegos':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6.5 7.5h11a4.5 4.5 0 0 1 4.4 5.4l-.8 3.6a2.3 2.3 0 0 1-4 1l-1.9-2.1a1.5 1.5 0 0 0-1.1-.5H9.9a1.5 1.5 0 0 0-1.1.5l-1.9 2.1a2.3 2.3 0 0 1-4-1l-.8-3.6a4.5 4.5 0 0 1 4.4-5.4Z" />
          <path d="M8 10.5v3" />
          <path d="M6.5 12h3" />
          <circle cx="15.5" cy="11" r="0.85" fill="currentColor" stroke="none" />
          <circle cx="17.5" cy="13" r="0.85" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'finanzas':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3.5 19.5h17" />
          <path d="M4.5 14.5 9.5 9.5l3.5 3.5 6.5-7" />
          <path d="M15.5 6h4v4" />
          <path d="M7 19.5v-2.5" />
          <path d="M12 19.5v-4" />
          <path d="M17 19.5v-6" />
        </svg>
      );

    case 'festivos':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
          <path d="M8 3v3.5" />
          <path d="M16 3v3.5" />
          <path d="M3.5 9.5h17" />
          <path d="M8 14.5h2.5" />
          <path d="M13.5 14.5H16" />
          <path d="M10.5 14.5c.8-1.4 2.2-1.4 3 0" />
          <circle cx="8" cy="17.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="16" cy="17.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'biblioteca':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z" />
          <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v17h4.5a2.5 2.5 0 0 1 2.5 2V5.5Z" />
          <path d="M15.5 3v6l1.5-1.2L18.5 9V3" />
        </svg>
      );

    case 'luz':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M13 2.5 5.5 13h5.5l-1 8.5L18.5 11H13V2.5Z" />
        </svg>
      );

    case 'tiempo':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="9.5" cy="9" r="3" />
          <path d="M9.5 3.5v1" />
          <path d="M4 9h1" />
          <path d="M5.6 5.1l.7.7" />
          <path d="M13.4 5.1l-.7.7" />
          <path d="M7.5 17.5h9a3.25 3.25 0 0 0 .4-6.48A4.5 4.5 0 0 0 8.2 12a2.75 2.75 0 0 0-.7 5.5Z" />
          <path d="M9 20.5h6" />
        </svg>
      );

    case 'alimentos':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2" />
          <path d="M17 3.5h2A1.5 1.5 0 0 1 20.5 5v2" />
          <path d="M20.5 17v2a1.5 1.5 0 0 1-1.5 1.5h-2" />
          <path d="M7 20.5H5A1.5 1.5 0 0 1 3.5 19v-2" />
          <path d="M7 8v8" />
          <path d="M10 8v8" />
          <path d="M13.5 8v8" />
          <path d="M17 8v8" />
          <path d="M5 12h14" />
        </svg>
      );

    case 'briscatro':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="5" width="11" height="15.5" rx="2" transform="rotate(-8 9.5 12.75)" />
          <rect x="9.5" y="3.5" width="11" height="15.5" rx="2" />
          <circle cx="15" cy="11.25" r="2.2" />
          <path d="M15 7.5v1" />
          <path d="M15 14v1" />
        </svg>
      );

    case 'savedemocracy':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 9.5 12 4l8 5.5" />
          <path d="M5 9.5h14" />
          <path d="M7 9.5v7.5" />
          <path d="M12 9.5v7.5" />
          <path d="M17 9.5v7.5" />
          <path d="M4 17h16" />
          <path d="M3 20h18" />
        </svg>
      );

    case 'loteria':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3.5 8.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v1.7a1.8 1.8 0 0 0 0 3.6v1.7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-1.7a1.8 1.8 0 0 0 0-3.6V8.5Z" />
          <path d="M9.2 6.8v1.6" />
          <path d="M9.2 11.2v1.6" />
          <path d="M9.2 15.6v1.6" />
          <circle cx="15" cy="12" r="2.6" />
        </svg>
      );

    case 'trenes':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 5h5l1.5 2.5" />
          <path d="M3 15V9.5a2 2 0 0 1 2-2h7c3.6 0 6.6 2.1 8.1 5.6.4.9-.3 1.9-1.3 1.9H3Z" />
          <path d="M6 10.5h3" />
          <path d="M11.5 10.5h4" />
          <circle cx="7.5" cy="16.5" r="1.3" />
          <circle cx="15.5" cy="16.5" r="1.3" />
          <path d="M2.5 19h19" />
        </svg>
      );

    case 'buses':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4.8 16H3.5a1 1 0 0 1-1-1V8.5A2.5 2.5 0 0 1 5 6h12a2.5 2.5 0 0 1 2.4 1.8l1.1 3.7V15a1 1 0 0 1-1 1h-1.3" />
          <path d="M8.8 16h5.4" />
          <path d="M2.5 11.5h17.8" />
          <path d="M7.5 6v5.5" />
          <path d="M12.5 6v5.5" />
          <circle cx="6.8" cy="16.5" r="2" />
          <circle cx="16.2" cy="16.5" r="2" />
          <path d="M2 20h20" />
        </svg>
      );

    case 'runas':
      return (
        <svg
          className="h-6 w-6"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2.5 19.5 7v10L12 21.5 4.5 17V7L12 2.5Z" />
          <path d="M12 6.5v11" />
          <path d="m8.5 10 3.5-3.5L15.5 10" />
          <path d="m8.5 14 3.5 3.5 3.5-3.5" />
          <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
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
          width="160"
          height="160"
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
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <path d="M36 62h38v28H36" stroke="currentColor" strokeWidth="1.5" />
          <path d="M36 106h38v28H36" stroke="currentColor" strokeWidth="1.5" />
          <path d="M74 76h34v44H74" stroke="currentColor" strokeWidth="1.5" />
          <path d="M108 98h38" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="146" cy="98" r="4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'combustible':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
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
          width="160"
          height="160"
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
          width="160"
          height="160"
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

    case 'juegos':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <rect x="52" y="52" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="84" y="52" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="116" y="52" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="52" y="84" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="84" y="84" width="24" height="24" rx="12" stroke="currentColor" strokeWidth="1.5" />
          <rect x="116" y="84" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="84" y="116" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="116" y="116" width="24" height="24" rx="12" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'finanzas':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <path d="M34 134 72 96l26 22 44-48" stroke="currentColor" strokeWidth="1.5" />
          <path d="M124 70h18v18" stroke="currentColor" strokeWidth="1.5" />
          <rect x="44" y="122" width="12" height="24" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <rect x="70" y="108" width="12" height="38" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <rect x="96" y="116" width="12" height="30" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <rect x="122" y="92" width="12" height="54" rx="3" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'festivos':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <rect x="46" y="46" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="78" y="46" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="110" y="46" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="46" y="78" width="54" height="22" rx="11" stroke="currentColor" strokeWidth="1.5" />
          <rect x="110" y="78" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="46" y="110" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <rect x="78" y="110" width="54" height="22" rx="11" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'biblioteca':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <rect x="46" y="64" width="16" height="82" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <rect x="68" y="48" width="18" height="98" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <rect x="92" y="58" width="16" height="88" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <rect x="114" y="40" width="20" height="106" rx="3" stroke="currentColor" strokeWidth="1.5" />
          <path d="M36 146h112" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'luz':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <path d="M28 118h20V94h18v24h18V66h18v52h18V82h20" stroke="currentColor" strokeWidth="1.5" />
          <path d="M28 134h112" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M114 34 94 62h16l-4 22 20-28h-16l4-22Z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'tiempo':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <path d="M36 86c22-18 42 18 64 0s34-14 48-2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M36 108c22-18 42 18 64 0s34-14 48-2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M36 130c22-18 42 18 64 0s34-14 48-2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="118" cy="54" r="16" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'alimentos':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <path d="M46 54v80" stroke="currentColor" strokeWidth="3" />
          <path d="M58 54v80" stroke="currentColor" strokeWidth="1.5" />
          <path d="M70 54v80" stroke="currentColor" strokeWidth="4" />
          <path d="M84 54v80" stroke="currentColor" strokeWidth="1.5" />
          <path d="M96 54v80" stroke="currentColor" strokeWidth="3" />
          <path d="M110 54v80" stroke="currentColor" strokeWidth="1.5" />
          <path d="M120 54v80" stroke="currentColor" strokeWidth="4" />
          <path d="M134 54v80" stroke="currentColor" strokeWidth="2" />
          <path d="M34 94h114" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" />
        </svg>
      );

    case 'briscatro':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <rect x="44" y="64" width="52" height="74" rx="8" transform="rotate(-12 70 101)" stroke="currentColor" strokeWidth="1.5" />
          <rect x="78" y="48" width="56" height="80" rx="8" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="106" cy="88" r="14" stroke="currentColor" strokeWidth="1.5" />
          <path d="M106 66v8M106 102v8M84 88h8M120 88h8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'savedemocracy':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="108" cy="108" r="42" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="108" cy="108" rx="20" ry="42" stroke="currentColor" strokeWidth="1.5" />
          <path d="M66 108h84" stroke="currentColor" strokeWidth="1.5" />
          <path d="M72 88h72" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M72 128h72" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="88" cy="88" r="3.5" fill="currentColor" />
          <circle cx="128" cy="108" r="3.5" fill="currentColor" />
          <circle cx="96" cy="128" r="3.5" fill="currentColor" />
        </svg>
      );

    case 'loteria':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="106" cy="106" r="42" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="94" cy="96" r="16" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="126" cy="94" r="14" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="110" cy="124" r="17" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="94" cy="96" r="6" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="110" cy="124" r="6" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'trenes':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <path d="M30 144 144 30" stroke="currentColor" strokeWidth="1.5" />
          <path d="M56 144 144 56" stroke="currentColor" strokeWidth="1.5" />
          <path d="M40 120 68 148" stroke="currentColor" strokeWidth="1.5" />
          <path d="M62 98 90 126" stroke="currentColor" strokeWidth="1.5" />
          <path d="M84 76 112 104" stroke="currentColor" strokeWidth="1.5" />
          <path d="M106 54 134 82" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'buses':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <path d="M36 132c18-32 42-22 60-52s34-26 52-42" stroke="currentColor" strokeWidth="1.5" />
          <path d="M50 144c18-32 42-22 60-52s30-24 44-36" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="64" cy="106" r="5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="96" cy="80" r="5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="132" cy="50" r="5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'runas':
      return (
        <svg
          className="pointer-events-none absolute -right-4 -bottom-4 h-40 w-40 text-neutral-950/[0.045] dark:text-white/[0.055] transition-transform duration-300 group-hover:scale-105"
          width="160"
          height="160"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="106" cy="106" r="46" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="106" cy="106" r="30" stroke="currentColor" strokeWidth="1.5" />
          <path d="M106 54 142 80v52l-36 26-36-26V80l36-26Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M106 70v72" stroke="currentColor" strokeWidth="1.5" />
          <path d="M84 94l22-18 22 18" stroke="currentColor" strokeWidth="1.5" />
          <path d="M84 118l22 18 22-18" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}
