import {Search, WifiOff, X} from 'lucide-react';
import {useCallback, useMemo, useState} from 'react';
import {AppCard} from './components/AppCard';
import {FeedbackSection} from './components/FeedbackSection';
import {BRAND_LOGO_SRC, Header} from './components/Header';
import {IOSInstallModal} from './components/IOSInstallModal';
import {KofiFooterButton, KofiNotification} from './components/KofiDonation';
import {NameModal} from './components/NameModal';
import {WelcomeSection} from './components/WelcomeSection';
import {SUITE_APPS, type AppId} from './data/apps';
import {useOnlineStatus, usePWAInstall} from './hooks/usePWAInstall';
import {useTheme} from './hooks/useTheme';

type FilterMode = 'all' | 'pinned' | 'recent';

const STORAGE_NAME_KEY = 'xiviot-user-name';
const STORAGE_ONBOARDED_KEY = 'xiviot-onboarding-done';
const STORAGE_PINNED_KEY = 'xiviot-pinned-apps';
const STORAGE_RECENTS_KEY = 'xiviot-recent-apps';

function readStoredName(): string {
  try {
    return localStorage.getItem(STORAGE_NAME_KEY) ?? '';
  } catch {
    return '';
  }
}

function readStoredOnboarded(): boolean {
  try {
    return localStorage.getItem(STORAGE_ONBOARDED_KEY) === 'true' || !!localStorage.getItem(STORAGE_NAME_KEY);
  } catch {
    return false;
  }
}

function readStoredPinned(): AppId[] {
  try {
    const raw = localStorage.getItem(STORAGE_PINNED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStoredRecents(): Partial<Record<AppId, number>> {
  try {
    const raw = localStorage.getItem(STORAGE_RECENTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const {theme, toggleTheme} = useTheme();
  const {isInstallable, isInstalled, isIOS, install} = usePWAInstall();
  const isOnline = useOnlineStatus();

  const [userName, setUserName] = useState<string>(readStoredName);
  const [hasOnboarded, setHasOnboarded] = useState<boolean>(readStoredOnboarded);
  const [isNameModalOpen, setIsNameModalOpen] = useState<boolean>(() => !readStoredOnboarded());
  const [showIOSGuide, setShowIOSGuide] = useState<boolean>(false);

  const [pinnedIds, setPinnedIds] = useState<AppId[]>(readStoredPinned);
  const [recentMap, setRecentMap] = useState<Partial<Record<AppId, number>>>(readStoredRecents);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');

  const handleSaveName = useCallback((name: string) => {
    setUserName(name);
    setHasOnboarded(true);
    setIsNameModalOpen(false);
    try {
      localStorage.setItem(STORAGE_NAME_KEY, name);
      localStorage.setItem(STORAGE_ONBOARDED_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSkipName = useCallback(() => {
    setUserName('');
    setHasOnboarded(true);
    setIsNameModalOpen(false);
    try {
      localStorage.removeItem(STORAGE_NAME_KEY);
      localStorage.setItem(STORAGE_ONBOARDED_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleTogglePin = useCallback((id: AppId) => {
    setPinnedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_PINNED_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleLaunchApp = useCallback((id: AppId) => {
    setRecentMap((prev) => {
      const next = {...prev, [id]: Date.now()};
      try {
        localStorage.setItem(STORAGE_RECENTS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleInstallPWA = useCallback(async () => {
    if (isInstallable) {
      await install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  }, [isInstallable, isIOS, install]);

  const lastUsedId = useMemo<AppId | null>(() => {
    let latestId: AppId | null = null;
    let latestTime = 0;
    for (const [id, ts] of Object.entries(recentMap) as [AppId, number][]) {
      if (typeof ts === 'number' && ts > latestTime) {
        latestTime = ts;
        latestId = id;
      }
    }
    return latestId;
  }, [recentMap]);

  const filteredApps = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let list = SUITE_APPS.filter((app) => {
      if (filterMode === 'pinned' && !pinnedIds.includes(app.id)) {
        return false;
      }
      if (filterMode === 'recent' && !recentMap[app.id]) {
        return false;
      }
      if (!query) return true;
      return (
        app.name.toLowerCase().includes(query) ||
        app.description.toLowerCase().includes(query) ||
        app.category.toLowerCase().includes(query) ||
        app.route.toLowerCase().includes(query) ||
        app.keywords.some((kw) => kw.includes(query))
      );
    });

    if (filterMode === 'recent') {
      list = [...list].sort((a, b) => (recentMap[b.id] ?? 0) - (recentMap[a.id] ?? 0));
    }

    return list;
  }, [searchQuery, filterMode, pinnedIds, recentMap]);

  const handleJumpToFeedback = useCallback(() => {
    const el = document.getElementById('sugerencias');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const canInstallPWA = !isInstalled && (isInstallable || isIOS);

  return (
    <div className="native-scroll flex min-h-screen flex-col bg-neutral-100 text-neutral-950 transition-colors duration-200 dark:bg-[#0f0f0f] dark:text-neutral-50">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenNameModal={() => setIsNameModalOpen(true)}
        hasName={!!userName.trim()}
        canInstallPWA={canInstallPWA}
        onInstallPWA={handleInstallPWA}
        onJumpToFeedback={handleJumpToFeedback}
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-3 py-4 sm:px-6 sm:py-8 lg:px-8">
        <WelcomeSection
          userName={userName}
          onEditName={() => setIsNameModalOpen(true)}
        />

        <section aria-label="Aplicaciones disponibles" className="mt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-sm">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-400 dark:text-neutral-500"
                aria-hidden="true"
              />
              <label htmlFor="suite-search" className="sr-only">
                Buscar aplicación
              </label>
              <input
                id="suite-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar aplicación o ruta..."
                className="min-h-[44px] w-full rounded-xl border border-neutral-200 bg-white pr-11 pl-10 text-sm text-neutral-950 placeholder:text-neutral-400 transition-colors focus:border-neutral-950 focus:outline-none dark:border-neutral-800 dark:bg-[#171717] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white [&::-webkit-search-cancel-button]:hidden"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute top-1/2 right-0 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl text-neutral-400 transition-colors hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:text-neutral-500 dark:hover:text-white dark:focus-visible:ring-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Filtrar aplicaciones"
              className="inline-flex w-full items-center gap-1 rounded-xl border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-[#171717] sm:w-auto"
            >
              {(
                [
                  {id: 'all', label: 'Todas'},
                  {id: 'pinned', label: 'Fijadas'},
                  {id: 'recent', label: 'Recientes'},
                ] as const
              ).map((tab) => {
                const isActive = filterMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilterMode(tab.id)}
                    aria-pressed={isActive}
                    className={`min-h-[36px] flex-1 rounded-lg px-3.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white sm:flex-initial ${
                      isActive
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950'
                        : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredApps.length > 0 ? (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3">
              {filteredApps.map((app) => (
                <AppCard
                  key={app.id}
                  app={app}
                  isPinned={pinnedIds.includes(app.id)}
                  isLastUsed={lastUsedId === app.id}
                  onTogglePin={handleTogglePin}
                  onLaunch={handleLaunchApp}
                />
              ))}
            </div>
          ) : (
            <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white px-6 py-12 text-center dark:border-neutral-800 dark:bg-[#171717]">
              <p className="text-sm font-medium text-neutral-950 dark:text-white">
                {filterMode === 'pinned'
                  ? 'Todavía no has fijado ninguna aplicación.'
                  : filterMode === 'recent'
                    ? 'Aún no has abierto aplicaciones desde este dispositivo.'
                    : 'No hay aplicaciones que coincidan con tu búsqueda.'}
              </p>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                {filterMode === 'pinned'
                  ? 'Pulsa el icono de estrella en cualquier tarjeta para fijarla aquí.'
                  : filterMode === 'recent'
                    ? 'Tus accesos recientes aparecerán aquí automáticamente.'
                    : 'Prueba con otro término o muestra todas las aplicaciones.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setFilterMode('all');
                }}
                className="mt-4 min-h-[44px] rounded-xl bg-neutral-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:ring-white"
              >
                Ver todas las aplicaciones
              </button>
            </div>
          )}
        </section>

        <FeedbackSection userName={userName} />
      </main>

      <footer className="mx-auto flex w-full max-w-5xl flex-col gap-3 border-t border-neutral-200/80 px-3 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-xs text-neutral-500 dark:border-neutral-800/80 dark:text-neutral-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5 lg:px-8">
        <div className="flex items-center gap-2.5">
          <img
            src={BRAND_LOGO_SRC}
            alt="Suite de aplicaciones by XivIoT"
            width={24}
            height={24}
            className="h-6 w-6 rounded-md bg-[#1c1c1c] object-cover ring-1 ring-black/10 dark:ring-white/15"
            referrerPolicy="no-referrer"
          />
          <span className="font-medium text-neutral-700 dark:text-neutral-300">
            Suite de aplicaciones by XivIoT
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
          <a
            href="#sugerencias"
            className="inline-flex min-h-[44px] items-center transition-colors hover:text-neutral-950 dark:hover:text-white"
          >
            Sugerencias
          </a>
          <KofiFooterButton />
          <a
            href="https://xiviot.com/"
            className="inline-flex min-h-[44px] items-center font-mono tabular-nums transition-colors hover:text-neutral-950 dark:hover:text-white"
          >
            xiviot.com
          </a>
        </div>
      </footer>

      <KofiNotification />

      {!isOnline && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-3 z-40 flex items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white shadow-lg dark:border-neutral-200 dark:bg-white dark:text-neutral-950 sm:left-4"
        >
          <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Sin conexión · Suite en caché</span>
        </div>
      )}

      <NameModal
        isOpen={isNameModalOpen}
        isFirstVisit={!hasOnboarded}
        initialName={userName}
        onSave={handleSaveName}
        onSkip={handleSkipName}
        onClose={() => setIsNameModalOpen(false)}
      />

      <IOSInstallModal
        isOpen={showIOSGuide}
        onClose={() => setShowIOSGuide(false)}
      />
    </div>
  );
}
