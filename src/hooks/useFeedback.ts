import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {useCallback, useEffect, useState} from 'react';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  FEEDBACK_LIMITS,
  type FeedbackItem,
  type FeedbackStatus,
  type FeedbackType,
} from '../types/feedback';

const FEEDBACK_CACHE_KEY = 'xiviot-feedback-cache-v1';

function readCachedFeedback(): FeedbackItem[] {
  try {
    const raw = localStorage.getItem(FEEDBACK_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCachedFeedback(items: FeedbackItem[]) {
  try {
    localStorage.setItem(FEEDBACK_CACHE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

function toMillis(value: unknown): number {
  if (value instanceof Timestamp) return value.toMillis();
  if (typeof value === 'number') return value;
  return Date.now();
}

function createFeedbackId(): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 14)
      : Math.random().toString(36).slice(2, 12);
  return `fb_${Date.now().toString(36)}_${randomPart}`;
}

export interface SubmitFeedbackInput {
  type: FeedbackType;
  appId: string;
  title: string;
  description: string;
  authorName: string;
}

export function useFeedback() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [hasAdminDoc, setHasAdminDoc] = useState<boolean>(false);
  const [items, setItems] = useState<FeedbackItem[]>(readCachedFeedback);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [syncError, setSyncError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setHasAdminDoc(false);

      if (nextUser) {
        try {
          const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
          setHasAdminDoc(adminSnap.exists());
        } catch {
          setHasAdminDoc(false);
        }
      }

      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const isAdmin = Boolean(
    user &&
      ((user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL) || hasAdminDoc),
  );

  useEffect(() => {
    if (!authReady) return;

    const path = 'feedback';
    const q = query(
      collection(db, path),
      where('status', 'in', ['pendiente', 'resuelta', 'inviable']),
      limit(100),
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const nextItems: FeedbackItem[] = snapshot.docs
          .map((docSnap) => {
            const data = docSnap.data();
            return {
              id: docSnap.id,
              type: (data.type as FeedbackType) ?? 'sugerencia',
              appId: typeof data.appId === 'string' ? data.appId : 'general',
              title: typeof data.title === 'string' ? data.title : '',
              description: typeof data.description === 'string' ? data.description : '',
              authorName: typeof data.authorName === 'string' ? data.authorName : '',
              status: (data.status as FeedbackStatus) ?? 'pendiente',
              statusReason: typeof data.statusReason === 'string' ? data.statusReason : '',
              createdAtMs: toMillis(data.createdAt),
              updatedAtMs: toMillis(data.updatedAt),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);

        setItems(nextItems);
        writeCachedFeedback(nextItems);
        setSyncError(null);
        setIsLoading(false);
      },
      (error) => {
        setIsLoading(false);
        setSyncError('No se pudo sincronizar el listado en este momento.');
        try {
          handleFirestoreError(error, OperationType.LIST, path);
        } catch {
          // Structured error logged via handleFirestoreError; keep UI resilient
        }
      },
    );

    return unsubscribe;
  }, [authReady]);

  const signInWithGoogle = useCallback(async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const code = (error as {code?: string})?.code;
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      throw error;
    }
  }, []);

  const signOutAdmin = useCallback(async () => {
    await signOut(auth);
  }, []);

  const submitFeedback = useCallback(async (input: SubmitFeedbackInput) => {
    const cleanAppId = input.appId.trim().toLowerCase();
    const cleanTitle = input.title.trim().slice(0, FEEDBACK_LIMITS.titleMax);
    const cleanDescription = input.description.trim().slice(0, FEEDBACK_LIMITS.descriptionMax);
    const cleanAuthor = input.authorName.trim().slice(0, FEEDBACK_LIMITS.authorNameMax);

    if (
      cleanAppId.length < FEEDBACK_LIMITS.appIdMin ||
      cleanAppId.length > FEEDBACK_LIMITS.appIdMax ||
      !FEEDBACK_LIMITS.appIdPattern.test(cleanAppId)
    ) {
      throw new Error('Selecciona una aplicación válida.');
    }
    if (cleanTitle.length < FEEDBACK_LIMITS.titleMin) {
      throw new Error(`El título debe tener al menos ${FEEDBACK_LIMITS.titleMin} caracteres.`);
    }
    if (cleanDescription.length < FEEDBACK_LIMITS.descriptionMin) {
      throw new Error(
        `La descripción debe tener al menos ${FEEDBACK_LIMITS.descriptionMin} caracteres.`,
      );
    }

    const id = createFeedbackId();
    const path = `feedback/${id}`;

    try {
      await setDoc(doc(db, 'feedback', id), {
        type: input.type,
        appId: cleanAppId,
        title: cleanTitle,
        description: cleanDescription,
        authorName: cleanAuthor,
        status: 'pendiente',
        statusReason: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  }, []);

  const updateFeedbackStatus = useCallback(
    async (id: string, status: FeedbackStatus, statusReason: string) => {
      if (!isAdmin) {
        throw new Error('Solo el administrador puede actualizar el estado.');
      }

      const cleanReason = statusReason.trim().slice(0, FEEDBACK_LIMITS.statusReasonMax);
      if (status === 'inviable' && cleanReason.length < FEEDBACK_LIMITS.statusReasonMinInviable) {
        throw new Error(
          `Para marcar como Inviable debes escribir una razón de al menos ${FEEDBACK_LIMITS.statusReasonMinInviable} caracteres.`,
        );
      }

      const path = `feedback/${id}`;
      try {
        await updateDoc(doc(db, 'feedback', id), {
          status,
          statusReason: status === 'pendiente' ? '' : cleanReason,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [isAdmin],
  );

  const deleteFeedback = useCallback(
    async (id: string) => {
      if (!isAdmin) {
        throw new Error('Solo el administrador puede eliminar entradas.');
      }
      const path = `feedback/${id}`;
      try {
        await deleteDoc(doc(db, 'feedback', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [isAdmin],
  );

  return {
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
  };
}
