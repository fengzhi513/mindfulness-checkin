import { useMemo } from 'react';
import { useCheckin } from './useCheckin';
import { calculateStreak, calculateLongestStreak } from '../utils/dateUtils';

export const useProgress = () => {
  const { records } = useCheckin();
  const checkinDates = useMemo(() => records.map(r => r.date), [records]);

  const progress = useMemo(() => ({
    totalDays: records.length,
    currentStreak: calculateStreak(checkinDates),
    longestStreak: calculateLongestStreak(checkinDates),
    checkinDates: [...checkinDates].sort().reverse(),
    records: [...records].sort((a, b) => b.timestamp - a.timestamp)
  }), [records, checkinDates]);

  return progress;
};
