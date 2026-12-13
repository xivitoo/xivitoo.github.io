export type FeedbackType = 'sugerencia' | 'error' | 'mejora';

export type FeedbackStatus = 'pendiente' | 'resuelta' | 'inviable';

export interface FeedbackItem {
  id: string;
  type: FeedbackType;
  appId: string;
  title: string;
  description: string;
  authorName: string;
  status: FeedbackStatus;
  statusReason: string;
  createdAtMs: number;
  updatedAtMs: number;
}

/**
 * Synchronized verbatim with firebase-blueprint.json & firestore.rules.
 */
export const FEEDBACK_LIMITS = {
  appIdMin: 2,
  appIdMax: 32,
  appIdPattern: /^[a-z0-9_-]+$/,
  titleMin: 3,
  titleMax: 100,
  descriptionMin: 5,
  descriptionMax: 1200,
  authorNameMax: 40,
  statusReasonMinInviable: 5,
  statusReasonMax: 500,
} as const;
