import { CheckinRecord } from '../types';

const STORAGE_KEYS = {
  CHECKIN_RECORDS: 'mindfulness_checkin_records',
  LAST_CHECKIN: 'mindfulness_last_checkin',
  CLEANUP_DONE: 'mindfulness_cleanup_done'
};

export const storage = {
  getCheckinRecords: (): CheckinRecord[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CHECKIN_RECORDS);
      if (!data) return [];

      const parsed = JSON.parse(data);

      // 处理旧数据格式（字符串数组）
      if (Array.isArray(parsed)) {
        if (parsed.length === 0) {
          return [];
        }
        // 检查是否是旧格式（字符串数组）
        if (typeof parsed[0] === 'string') {
          // 检查是否已经清理过
          const cleanupDone = localStorage.getItem(STORAGE_KEYS.CLEANUP_DONE);
          if (cleanupDone) {
            console.log('已清理过旧数据，不再清除');
            return [];
          }

          // 旧格式：清除旧数据
          console.log('检测到旧数据格式，已清除');
          localStorage.removeItem(STORAGE_KEYS.CHECKIN_RECORDS);
          localStorage.removeItem(STORAGE_KEYS.LAST_CHECKIN);
          localStorage.setItem(STORAGE_KEYS.CLEANUP_DONE, 'true');
          return [];
        }
        // 新格式：对象数组
        return parsed as CheckinRecord[];
      }

      return [];
    } catch (error) {
      console.error('读取打卡记录失败:', error);
      return [];
    }
  },

  saveCheckinRecords: (records: CheckinRecord[]): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.CHECKIN_RECORDS, JSON.stringify(records));
    } catch (error) {
      console.error('保存打卡记录失败:', error);
    }
  },

  getCheckinRecordsUnsafe: (): CheckinRecord[] => {
    // 不清除旧数据的版本，用于调试
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CHECKIN_RECORDS);
      if (!data) return [];

      const parsed = JSON.parse(data);

      if (Array.isArray(parsed)) {
        return parsed as CheckinRecord[];
      }

      return [];
    } catch (error) {
      console.error('读取打卡记录失败:', error);
      return [];
    }
  },

  getLastCheckin: (): string | null => {
    try {
      return localStorage.getItem(STORAGE_KEYS.LAST_CHECKIN);
    } catch {
      return null;
    }
  },

  setLastCheckin: (date: string): void => {
    try {
      localStorage.setItem(STORAGE_KEYS.LAST_CHECKIN, date);
    } catch (error) {
      console.error('设置最后打卡日期失败:', error);
    }
  },

  clear: (): void => {
    localStorage.removeItem(STORAGE_KEYS.CHECKIN_RECORDS);
    localStorage.removeItem(STORAGE_KEYS.LAST_CHECKIN);
  }
};



