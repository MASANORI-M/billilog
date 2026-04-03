import { create } from 'zustand';
import type { PositionStat, ShotTypeStat, DailyStat } from '@/types/models';
import * as attemptRepo from '@/lib/repositories/attempts';

interface StatsState {
  positionStats: PositionStat[];
  shotTypeStats: ShotTypeStat[];
  dailyStats: DailyStat[];
  todayStats: { total: number; success: number; rate: number };
  isLoading: boolean;

  fetchStats: (dateFrom?: string, dateTo?: string) => Promise<void>;
  fetchTodayStats: (date: string) => Promise<void>;
}

export const useStatsStore = create<StatsState>((set) => ({
  positionStats: [],
  shotTypeStats: [],
  dailyStats: [],
  todayStats: { total: 0, success: 0, rate: 0 },
  isLoading: false,

  fetchStats: async (dateFrom, dateTo) => {
    set({ isLoading: true });
    const [positionStats, shotTypeStats, dailyStats] = await Promise.all([
      attemptRepo.getPositionStats(dateFrom, dateTo),
      attemptRepo.getShotTypeStats(dateFrom, dateTo),
      attemptRepo.getDailyStats(dateFrom, dateTo),
    ]);
    set({ positionStats, shotTypeStats, dailyStats, isLoading: false });
  },

  fetchTodayStats: async (date) => {
    const todayStats = await attemptRepo.getTodayStats(date);
    set({ todayStats });
  },
}));
