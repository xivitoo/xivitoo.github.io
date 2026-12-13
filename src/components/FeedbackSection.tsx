import {
  Ban,
  Bug,
  CheckCircle2,
  Clock,
  Lightbulb,
  Lock,
  LogOut,
  MessageSquarePlus,
  Pencil,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {useEffect, useMemo, useState, type FormEvent} from 'react';
import {SUITE_APPS} from '../data/apps';
import {useFeedback} from '../hooks/useFeedback';
import {ADMIN_EMAIL} from '../lib/firebase';
import {
  FEEDBACK_LIMITS,
  type FeedbackItem,
  type FeedbackStatus,
  type FeedbackType,
} from '../types/feedback';

interface FeedbackSectionProps {
  userName: string;
}

const TYPE_META: Record<
  FeedbackType,
  {label: string; plural: string; icon: typeof Lightbulb}
> = {
  sugerencia: {label: 'Sugerencia', plural: 'Sugerencias', icon: Lightbulb},
  error: {label: 'Error', plural: 'Errores', icon: Bug},
  mejora: {label: 'Mejora', plural: 'Mejoras', icon: Sparkles},
};

const STATUS_META: Record<
  FeedbackStatus,
  {label: string; plural: string; icon: typeof Clock}
> = {
  pendiente: {label: 'Pendiente', plural: 'Pendientes', icon: Clock},
  resuelta: {label: 'Resuelta', plural: 'Resueltas', icon: CheckCircle2},
  inviable: {label: 'Inviable', plural: 'Inviables', icon: Ban},
};

const APP_LABEL_MAP = new Map<string, string>([
  ['general', 'Suite general'],
  ...SUITE_APPS.map((app) => [app.id, app.name] as const),
]);

function formatFeedbackDate(ms: number): string {
  try {
    return new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(ms));
  } catch {
    return '';
  }
}

interface FeedbackItemCardProps {
  item: FeedbackItem;
  isAdmin: boolean;
  onUpdateStatus: (id: string, status: FeedbackStatus, reason: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

function FeedbackItemCard({
  item,
  isAdmin,
  onUpdateStatus,
  onDelete,
}: FeedbackItemCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftStatus, setDraftStatus] = useState<FeedbackStatus>(item.status);
  const [draftReason, setDraftReason] = useState<string>(item.statusReason);
  const [editError, setEditError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setDraftStatus(item.status);
    setDraftReason(item.statusReason);
  }, [item.status, item.statusReason]);

  const typeInfo = TYPE_META[item.type] ?? TYPE_META.sugerencia;
  const statusInfo = STATUS_META[item.status] ?? STATUS_META.pendiente;
  const TypeIcon = typeInfo.icon;
  const StatusIcon = statusInfo.icon;
  const appLabel = APP_LABEL_MAP.get(item.appId) ?? item.appId;

  const trimmedDraftReason = draftReason.trim();
  const inviableMissingReason =
    draftStatus === 'inviable' &&
    trimmedDraftReason.length < FEEDBACK_LIMITS.statusReasonMinInviable;

  const handleSaveStatus = async (e: FormEvent) => {
    e.preventDefault();
    setEditError(null);

    if (inviableMissingReason) {
      setEditError(
        `Debes indicar una razón de al menos ${FEEDBACK_LIMITS.statusReasonMinInviable} caracteres para marcarla como Inviable.`,
      );
      return;
    }

    setIsSaving(true);
    try {
      await onUpdateStatus(item.id, draftStatus, trimmedDraftReason);
      setIsEditing(false);
    } catch (error) {
      setEditError(
        error instanceof Error
          ? error.message
          : 'No se pudo actualizar el estado.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    setIsSaving(true);
    try {
      await onDelete(item.id);
    } catch (error) {
      setEditError(
        error instanceof Error ? error.message : 'No se pudo eliminar la entrada.',
      );
      setIsSaving(false);
      setConfirmDelete(false);
    }
  };

  const statusBadgeClass =
    item.status === 'resuelta'
      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950'
      : item.status === 'inviable'
        ? 'border border-dashed border-neutral-400 bg-neutral-100/70 text-neutral-800 dark:border-neutral-600 dark:bg-neutral-800/60 dark:text-neutral-200'
        : 'border border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800/80 dark:text-neutral-300';

  return (
    <article className="rounded-2xl border border-neutral-200 bg-white p-4 transition-colors dark:border-neutral-800 dark:bg-[#171717] sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800/70 dark:text-neutral-300">
            <TypeIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{typeInfo.label}</span>
          </span>

          <span className="inline-flex items-center rounded-lg border border-neutral-200/80 px-2.5 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
            {appLabel}
          </span>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ${statusBadgeClass}`}
        >
          <StatusIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{statusInfo.label}</span>
        </span>
      </div>

      <h3 className="mt-3 text-base font-semibold tracking-tight text-neutral-950 dark:text-white">
        {item.title}
      </h3>

      <p className="mt-1.5 whitespace-pre-line break-words text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
        {item.description}
      </p>

      {item.status === 'inviable' && item.statusReason && (
        <div className="mt-3.5 rounded-xl border border-neutral-300 bg-neutral-100/80 px-3.5 py-2.5 dark:border-neutral-700 dark:bg-neutral-900/70">
          <p className="text-xs font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            Motivo de inviabilidad
          </p>
          <p className="mt-1 whitespace-pre-line break-words text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
            {item.statusReason}
          </p>
        </div>
      )}

      {item.status === 'resuelta' && item.statusReason && (
        <div className="mt-3.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 dark:border-neutral-800 dark:bg-neutral-900/50">
          <p className="text-xs font-semibold tracking-tight text-neutral-800 dark:text-neutral-200">
            Nota de resolución
          </p>
          <p className="mt-1 whitespace-pre-line break-words text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
            {item.statusReason}
          </p>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200/70 pt-3 text-xs text-neutral-500 dark:border-neutral-800/80 dark:text-neutral-400">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-neutral-700 dark:text-neutral-300">
            {item.authorName || 'Anónimo'}
          </span>
          <span aria-hidden="true">·</span>
          <time className="tabular-nums" dateTime={new Date(item.createdAtMs).toISOString()}>
            {formatFeedbackDate(item.createdAtMs)}
          </time>
        </div>

        {isAdmin && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsEditing((prev) => !prev);
                setEditError(null);
                setConfirmDelete(false);
              }}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-200/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700 dark:focus-visible:ring-white"
            >
              <Pencil className="h-3 w-3" aria-hidden="true" />
              <span>{isEditing ? 'Cerrar edición' : 'Gestionar'}</span>
            </button>

            {confirmDelete ? (
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={handleConfirmDelete}
                  className="inline-flex min-h-[34px] items-center rounded-lg bg-neutral-900 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-50 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                >
                  Confirmar
                </button>
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => setConfirmDelete(false)}
                  className="inline-flex min-h-[34px] items-center rounded-lg border border-neutral-200 px-2.5 py-1 text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                aria-label="Eliminar propuesta"
                title="Eliminar propuesta"
                className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-neutral-200 px-2.5 py-1 text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:border-neutral-700 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white dark:focus-visible:ring-white"
              >
                <Trash2 className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>

      {isAdmin && isEditing && (
        <form
          onSubmit={handleSaveStatus}
          className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-[#111111]"
        >
          <p className="text-xs font-semibold text-neutral-900 dark:text-white">
            Cambiar estado
          </p>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5 sm:gap-2">
            {(['pendiente', 'resuelta', 'inviable'] as const).map((st) => {
              const meta = STATUS_META[st];
              const Icon = meta.icon;
              const selected = draftStatus === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setDraftStatus(st);
                    setEditError(null);
                  }}
                  aria-pressed={selected}
                  className={`flex min-h-[42px] flex-col items-center justify-center gap-1 rounded-xl border px-1.5 py-1.5 text-[11px] font-medium transition-colors sm:flex-row sm:gap-1.5 sm:px-3 sm:text-xs ${
                    selected
                      ? 'border-neutral-950 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-950'
                      : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-[#171717] dark:text-neutral-300 dark:hover:bg-neutral-800'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>

          {draftStatus !== 'pendiente' && (
            <div className="mt-3">
              <label
                htmlFor={`reason-${item.id}`}
                className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
              >
                {draftStatus === 'inviable'
                  ? `Razón de inviabilidad (obligatoria, mín. ${FEEDBACK_LIMITS.statusReasonMinInviable} caracteres)`
                  : 'Nota de resolución (opcional)'}
              </label>
              <textarea
                id={`reason-${item.id}`}
                rows={3}
                value={draftReason}
                maxLength={FEEDBACK_LIMITS.statusReasonMax}
                required={draftStatus === 'inviable'}
                onChange={(e) => {
                  setDraftReason(e.target.value);
                  if (editError) setEditError(null);
                }}
                placeholder={
                  draftStatus === 'inviable'
                    ? 'Explica brevemente por qué no es viable implementar esta propuesta...'
                    : 'Detalle opcional sobre la solución o cambio aplicado...'
                }
                className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none dark:border-neutral-700 dark:bg-[#171717] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white"
              />
              <div className="mt-1 flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400">
                <span>
                  {draftStatus === 'inviable'
                    ? 'Visible públicamente junto a la propuesta.'
                    : 'Se mostrará como nota si escribes algo.'}
                </span>
                <span className="tabular-nums">
                  {draftReason.length}/{FEEDBACK_LIMITS.statusReasonMax}
                </span>
              </div>
            </div>
          )}

          {editError && (
            <p
              role="alert"
              className="mt-2.5 rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs font-medium text-neutral-900 dark:border-neutral-700 dark:bg-[#171717] dark:text-neutral-100"
            >
              {editError}
            </p>
          )}

          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="min-h-[38px] rounded-xl border border-neutral-200 bg-white px-3.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-[#171717] dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSaving || inviableMissingReason}
              className="min-h-[38px] rounded-xl bg-neutral-900 px-4 text-xs font-medium text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              {isSaving ? 'Guardando...' : 'Guardar estado'}
            </button>
          </div>
        </form>
      )}
    </article>
  );
}

export function FeedbackSection({userName}: FeedbackSectionProps) {
  const {
    user,
    authReady,
    isAdmin,
    items,
    isLoading,
    syncError,
    signInWithGoogle,
    signOutAdmin,
    submitFeedback,
    updateFeedbackStatus,
    deleteFeedback,
  } = useFeedback();

  const [statusFilter, setStatusFilter] = useState<'all' | FeedbackStatus>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | FeedbackType>('all');

  // Create modal state
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [formType, setFormType] = useState<FeedbackType>('sugerencia');
  const [formAppId, setFormAppId] = useState<string>('general');
  const [formTitle, setFormTitle] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formAuthor, setFormAuthor] = useState(() => userName.trim());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Admin modal state
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSigningIn, setIsSigningIn] = useState(false);

  useEffect(() => {
    if (isSubmitOpen && !formAuthor && userName.trim()) {
      setFormAuthor(userName.trim());
    }
  }, [isSubmitOpen, formAuthor, userName]);

  useEffect(() => {
    if (!isSubmitOpen && !isAdminModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSubmitOpen(false);
        setIsAdminModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSubmitOpen, isAdminModalOpen]);

  const counts = useMemo(() => {
    let pendiente = 0;
    let resuelta = 0;
    let inviable = 0;
    for (const item of items) {
      if (item.status === 'pendiente') pendiente += 1;
      else if (item.status === 'resuelta') resuelta += 1;
      else if (item.status === 'inviable') inviable += 1;
    }
    return {
      total: items.length,
      pendiente,
      resuelta,
      inviable,
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      return true;
    });
  }, [items, statusFilter, typeFilter]);

  const handleOpenSubmit = () => {
    setSubmitError(null);
    setSubmitSuccess(false);
    setIsSubmitOpen(true);
  };

  const handleSubmitForm = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      await submitFeedback({
        type: formType,
        appId: formAppId,
        title: formTitle,
        description: formDescription,
        authorName: formAuthor,
      });
      setFormTitle('');
      setFormDescription('');
      setFormType('sugerencia');
      setFormAppId('general');
      setIsSubmitOpen(false);
      setSubmitSuccess(true);
      setStatusFilter('all');
      setTypeFilter('all');
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'No se pudo enviar tu propuesta. Inténtalo de nuevo.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setIsSigningIn(true);
    try {
      await signInWithGoogle();
    } catch {
      setAuthError(
        'No se pudo completar el inicio de sesión con Google. Verifica que las ventanas emergentes estén permitidas.',
      );
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <section
      id="sugerencias"
      aria-label="Sugerencias, errores y mejoras"
      className="mt-8 scroll-mt-20 border-t border-neutral-200/80 pt-7 dark:border-neutral-800/80 sm:mt-10 sm:pt-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-2xl">
            Sugerencias, errores y mejoras
          </h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            Envía ideas o fallos de cualquier aplicación y consulta en directo si están pendientes, resueltos o inviables.
          </p>
        </div>

        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:shrink-0">
          <button
            type="button"
            onClick={handleOpenSubmit}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:ring-white sm:flex-initial"
          >
            <MessageSquarePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Enviar propuesta</span>
          </button>

          {isAdmin ? (
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:border-neutral-800 dark:bg-[#171717] dark:text-neutral-200 dark:hover:bg-neutral-800 dark:focus-visible:ring-white"
            >
              <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Salir admin</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAuthError(null);
                setIsAdminModalOpen(true);
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:border-neutral-800 dark:bg-[#171717] dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white dark:focus-visible:ring-white"
            >
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Panel admin</span>
            </button>
          )}
        </div>
      </div>

      {isAdmin && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-neutral-300 bg-white px-4 py-3 dark:border-neutral-700 dark:bg-[#171717]">
          <div className="flex items-center gap-2.5 text-xs text-neutral-800 dark:text-neutral-200">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              <strong>Panel privado activo</strong> ({user?.email}). Pulsa «Gestionar» en cualquier tarjeta para cambiar su estado o añadir el motivo.
            </span>
          </div>
        </div>
      )}

      {submitSuccess && (
        <div
          role="status"
          className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-xs font-medium text-neutral-900 dark:border-neutral-700 dark:bg-[#171717] dark:text-neutral-100"
        >
          <span>Propuesta registrada como Pendiente. Ya aparece en la lista pública.</span>
          <button
            type="button"
            onClick={() => setSubmitSuccess(false)}
            aria-label="Cerrar aviso"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {syncError && (
        <div
          role="status"
          className="mt-4 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-xs text-neutral-600 dark:border-neutral-800 dark:bg-[#171717] dark:text-neutral-400"
        >
          {syncError}
        </div>
      )}

      {/* Summary Counters */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {(
          [
            {id: 'all', label: 'Total', count: counts.total},
            {id: 'pendiente', label: 'Pendientes', count: counts.pendiente},
            {id: 'resuelta', label: 'Resueltas', count: counts.resuelta},
            {id: 'inviable', label: 'Inviables', count: counts.inviable},
          ] as const
        ).map((stat) => {
          const isActive = statusFilter === stat.id;
          return (
            <button
              key={stat.id}
              type="button"
              onClick={() => setStatusFilter(stat.id)}
              aria-pressed={isActive}
              className={`flex flex-col items-start rounded-2xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white ${
                isActive
                  ? 'border-neutral-950 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-950'
                  : 'border-neutral-200 bg-white text-neutral-950 hover:border-neutral-300 dark:border-neutral-800 dark:bg-[#171717] dark:text-white dark:hover:border-neutral-700'
              }`}
            >
              <span
                className={`text-xs font-medium ${
                  isActive
                    ? 'text-neutral-300 dark:text-neutral-600'
                    : 'text-neutral-500 dark:text-neutral-400'
                }`}
              >
                {stat.label}
              </span>
              <span className="mt-1 text-2xl font-bold tracking-tight tabular-nums">
                {stat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Type Filter Tabs */}
      <div className="mt-4 flex flex-col items-stretch justify-between gap-2.5 sm:flex-row sm:items-center sm:gap-3">
        <div
          role="group"
          aria-label="Filtrar por tipo"
          className="grid w-full grid-cols-2 gap-1 rounded-xl border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-[#171717] sm:inline-flex sm:w-auto sm:items-center"
        >
          {(
            [
              {id: 'all', label: 'Todos los tipos'},
              {id: 'sugerencia', label: 'Sugerencias'},
              {id: 'error', label: 'Errores'},
              {id: 'mejora', label: 'Mejoras'},
            ] as const
          ).map((tab) => {
            const isActive = typeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTypeFilter(tab.id)}
                aria-pressed={isActive}
                className={`min-h-[36px] rounded-lg px-2.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 dark:focus-visible:ring-white sm:px-3 ${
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

        {(statusFilter !== 'all' || typeFilter !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all');
              setTypeFilter('all');
            }}
            className="min-h-[36px] text-xs font-medium text-neutral-600 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:decoration-neutral-700 dark:hover:text-white"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Feedback List */}
      {isLoading && items.length === 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {[1, 2].map((skeleton) => (
            <div
              key={skeleton}
              className="h-36 animate-pulse rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-[#171717]"
            />
          ))}
        </div>
      ) : filteredItems.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {filteredItems.map((item) => (
            <FeedbackItemCard
              key={item.id}
              item={item}
              isAdmin={isAdmin}
              onUpdateStatus={updateFeedbackStatus}
              onDelete={deleteFeedback}
            />
          ))}
        </div>
      ) : (
        <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white px-6 py-10 text-center dark:border-neutral-800 dark:bg-[#171717]">
          <p className="text-sm font-medium text-neutral-950 dark:text-white">
            {items.length === 0
              ? 'Todavía no hay sugerencias, errores ni mejoras registradas.'
              : 'No hay entradas que coincidan con estos filtros.'}
          </p>
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            {items.length === 0
              ? 'Sé la primera persona en proponer una mejora o avisar de un fallo.'
              : 'Prueba a cambiar el estado o el tipo seleccionado.'}
          </p>
          <button
            type="button"
            onClick={
              items.length === 0
                ? handleOpenSubmit
                : () => {
                    setStatusFilter('all');
                    setTypeFilter('all');
                  }
            }
            className="mt-4 min-h-[42px] rounded-xl bg-neutral-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            {items.length === 0 ? 'Enviar primera propuesta' : 'Ver todas'}
          </button>
        </div>
      )}

      {/* Submit Feedback Modal */}
      {isSubmitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsSubmitOpen(false);
          }}
        >
          <div className="native-scroll max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xl dark:border-neutral-800 dark:bg-[#171717] sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="feedback-modal-title"
                  className="text-lg font-semibold tracking-tight text-neutral-950 dark:text-white"
                >
                  Enviar sugerencia, error o mejora
                </h3>
                <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                  Se publicará como Pendiente en el tablón de la suite.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsSubmitOpen(false)}
                aria-label="Cerrar"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="mt-5 space-y-4">
              <div>
                <span className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Tipo de aviso
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-1.5 sm:gap-2">
                  {(['sugerencia', 'error', 'mejora'] as const).map((typeKey) => {
                    const meta = TYPE_META[typeKey];
                    const Icon = meta.icon;
                    const selected = formType === typeKey;
                    return (
                      <button
                        key={typeKey}
                        type="button"
                        onClick={() => setFormType(typeKey)}
                        aria-pressed={selected}
                        className={`flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-xl border px-1.5 py-1.5 text-[11px] font-medium transition-colors sm:flex-row sm:gap-1.5 sm:px-3 sm:text-xs ${
                          selected
                            ? 'border-neutral-950 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-950'
                            : 'border-neutral-200 bg-neutral-50 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300 dark:hover:bg-neutral-800'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{meta.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="feedback-app"
                  className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Aplicación relacionada
                </label>
                <select
                  id="feedback-app"
                  value={formAppId}
                  onChange={(e) => setFormAppId(e.target.value)}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 text-sm text-neutral-950 focus:border-neutral-950 focus:outline-none dark:border-neutral-800 dark:bg-[#111111] dark:text-white dark:focus:border-white"
                >
                  <option value="general">Suite general (xiviot.com)</option>
                  {SUITE_APPS.map((app) => (
                    <option key={app.id} value={app.id}>
                      {app.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="feedback-title"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    Resumen breve
                  </label>
                  <span className="text-[11px] text-neutral-400 tabular-nums">
                    {formTitle.length}/{FEEDBACK_LIMITS.titleMax}
                  </span>
                </div>
                <input
                  id="feedback-title"
                  type="text"
                  required
                  minLength={FEEDBACK_LIMITS.titleMin}
                  maxLength={FEEDBACK_LIMITS.titleMax}
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Ej.: Añadir filtro por provincia en Combustible"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none dark:border-neutral-800 dark:bg-[#111111] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="feedback-description"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    Descripción detallada
                  </label>
                  <span className="text-[11px] text-neutral-400 tabular-nums">
                    {formDescription.length}/{FEEDBACK_LIMITS.descriptionMax}
                  </span>
                </div>
                <textarea
                  id="feedback-description"
                  rows={4}
                  required
                  minLength={FEEDBACK_LIMITS.descriptionMin}
                  maxLength={FEEDBACK_LIMITS.descriptionMax}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Explica qué ocurre o qué te gustaría que se añadiera..."
                  className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none dark:border-neutral-800 dark:bg-[#111111] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="feedback-author"
                    className="block text-xs font-medium text-neutral-700 dark:text-neutral-300"
                  >
                    Tu nombre o alias (opcional)
                  </label>
                  <span className="text-[11px] text-neutral-400 tabular-nums">
                    {formAuthor.length}/{FEEDBACK_LIMITS.authorNameMax}
                  </span>
                </div>
                <input
                  id="feedback-author"
                  type="text"
                  maxLength={FEEDBACK_LIMITS.authorNameMax}
                  value={formAuthor}
                  onChange={(e) => setFormAuthor(e.target.value)}
                  placeholder="Anónimo"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 text-sm text-neutral-950 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none dark:border-neutral-800 dark:bg-[#111111] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white"
                />
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="rounded-xl border border-neutral-300 bg-neutral-100 px-3.5 py-2.5 text-xs font-medium text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
                >
                  {submitError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={() => setIsSubmitOpen(false)}
                  className="min-h-[44px] w-full rounded-xl border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-[#171717] dark:text-neutral-300 dark:hover:bg-neutral-800 sm:w-auto"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-50 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 sm:w-auto"
                >
                  <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{isSubmitting ? 'Enviando...' : 'Publicar'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Admin Login Modal */}
      {isAdminModalOpen && !isAdmin && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAdminModalOpen(false);
          }}
        >
          <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xl dark:border-neutral-800 dark:bg-[#171717] sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-950">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3
                    id="admin-modal-title"
                    className="text-base font-semibold tracking-tight text-neutral-950 dark:text-white"
                  >
                    Panel privado de administración
                  </h3>
                  <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                    Acceso exclusivo para el propietario de la suite.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsAdminModalOpen(false)}
                aria-label="Cerrar"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {!authReady ? (
              <p className="mt-5 text-sm text-neutral-500 dark:text-neutral-400">
                Comprobando sesión...
              </p>
            ) : user ? (
              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 text-xs leading-relaxed text-neutral-700 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300">
                  Has iniciado sesión como <strong>{user.email}</strong>, pero solo la cuenta autorizada ({ADMIN_EMAIL}) puede gestionar los estados.
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => void signOutAdmin()}
                    className="min-h-[42px] rounded-xl border border-neutral-200 bg-white px-4 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-[#171717] dark:text-neutral-300 dark:hover:bg-neutral-800"
                  >
                    Cerrar sesión
                  </button>
                  <button
                    type="button"
                    disabled={isSigningIn}
                    onClick={() => void handleGoogleSignIn()}
                    className="min-h-[42px] rounded-xl bg-neutral-900 px-4 text-xs font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-50 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
                  >
                    {isSigningIn ? 'Abriendo Google...' : 'Cambiar de cuenta'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  Inicia sesión con tu cuenta de Google para marcar propuestas como <strong>Pendiente</strong>, <strong>Resuelta</strong> o <strong>Inviable</strong> con su motivo.
                </p>

                {authError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-neutral-300 bg-neutral-100 px-3.5 py-2.5 text-xs font-medium text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
                  >
                    {authError}
                  </p>
                )}

                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setIsAdminModalOpen(false)}
                    className="min-h-[44px] w-full rounded-xl border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-[#171717] dark:text-neutral-300 dark:hover:bg-neutral-800 sm:w-auto"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    disabled={isSigningIn}
                    onClick={() => void handleGoogleSignIn()}
                    className="min-h-[44px] w-full rounded-xl bg-neutral-900 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-50 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 sm:w-auto"
                  >
                    {isSigningIn ? 'Iniciando sesión...' : 'Iniciar sesión con Google'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
