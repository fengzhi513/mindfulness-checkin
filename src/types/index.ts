export interface MeritTask {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface CheckinRecord {
  date: string; // ISO date string: YYYY-MM-DD
  taskId: string;
  taskTitle: string;
  goal: string; // 手动设定的目标（30字以内）
  timestamp: number;
}

export interface UserProgress {
  totalDays: number;
  currentStreak: number;
  longestStreak: number;
  checkinDates: string[];
  records: CheckinRecord[];
}


