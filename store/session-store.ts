import { create } from 'zustand';
import type { Session, Attempt } from '@/types/models';
import * as sessionRepo from '@/lib/repositories/sessions';
import * as attemptRepo from '@/lib/repositories/attempts';

interface SessionState {
  currentSession: Session | null;
  sessions: Session[];
  /** 現在のセッションでの試行一覧（アンドゥ用） */
  currentAttempts: Attempt[];
  isLoading: boolean;

  /** 今日のセッションを開始（既存があれば再利用） */
  startSession: (date: string) => Promise<void>;
  endSession: (memo?: string) => Promise<void>;
  fetchSessions: () => Promise<void>;
  addAttempt: (positionId: string, result: number) => Promise<Attempt>;
  /** 直前の記録を取り消し */
  undoLastAttempt: () => Promise<void>;
}

export const useSessionStore = create<SessionState>((set, get) => ({
  currentSession: null,
  sessions: [],
  currentAttempts: [],
  isLoading: false,

  startSession: async (date) => {
    // 同日セッションがあれば再利用
    let session = await sessionRepo.getSessionByDate(date);
    if (!session) {
      session = await sessionRepo.createSession(date);
    }
    // 既存のattemptsを読み込み
    const attempts = await attemptRepo.getAttemptsBySession(session.id);
    set({ currentSession: session, currentAttempts: attempts });
  },

  endSession: async (memo) => {
    const { currentSession } = get();
    if (currentSession && memo !== undefined) {
      await sessionRepo.updateSessionMemo(currentSession.id, memo);
    }
    set({ currentSession: null, currentAttempts: [] });
  },

  fetchSessions: async () => {
    set({ isLoading: true });
    const sessions = await sessionRepo.getAllSessions();
    set({ sessions, isLoading: false });
  },

  addAttempt: async (positionId, result) => {
    const { currentSession } = get();
    if (!currentSession) throw new Error('セッションが開始されていません');

    const attempt = await attemptRepo.createAttempt(
      currentSession.id,
      positionId,
      result
    );
    set((state) => ({
      currentAttempts: [...state.currentAttempts, attempt],
    }));
    return attempt;
  },

  undoLastAttempt: async () => {
    const { currentAttempts } = get();
    if (currentAttempts.length === 0) return;

    const last = currentAttempts[currentAttempts.length - 1];
    await attemptRepo.deleteAttempt(last.id);
    set((state) => ({
      currentAttempts: state.currentAttempts.slice(0, -1),
    }));
  },
}));
