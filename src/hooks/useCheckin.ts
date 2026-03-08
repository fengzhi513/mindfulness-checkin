import { useState, useCallback, useEffect } from 'react';
import { storage } from '../utils/storage';
import { getToday } from '../utils/dateUtils';
import { CheckinRecord } from '../types';

export const useCheckin = () => {
  const [records, setRecords] = useState<CheckinRecord[]>(() =>
    storage.getCheckinRecords()
  );

  // 监听数据更新事件
  useEffect(() => {
    const handleUpdate = () => {
      const latestRecords = storage.getCheckinRecords();
      setRecords(latestRecords);
    };

    window.addEventListener('checkin-data-updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener('checkin-data-updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const checkin = useCallback((taskId: string, taskTitle: string, goal: string) => {
    const today = getToday();
    // 直接从 localStorage 读取最新数据，而不是使用 hook 内部的 records
    const latestRecords = storage.getCheckinRecords();

    // 安全地检查是否已打卡
    const hasChecked = latestRecords.some(r => {
      if (typeof r === 'string') return r === today;
      if (typeof r === 'object' && r !== null && 'date' in r) return (r as any).date === today;
      return false;
    });

    if (hasChecked) {
      return false;
    }

    const newRecord: CheckinRecord = {
      date: today,
      taskId,
      taskTitle,
      goal,
      timestamp: Date.now()
    };

    const newRecords = [...latestRecords, newRecord];
    setRecords(newRecords);
    storage.saveCheckinRecords(newRecords);
    storage.setLastCheckin(today);

    // 触发自定义事件通知其他组件
    window.dispatchEvent(new Event('checkin-data-updated'));

    return true;
  }, []);

  const hasCheckedToday = useCallback(() => {
    // 每次都从 localStorage 读取最新数据
    const latestRecords = storage.getCheckinRecords();
    const today = getToday();

    // 安全地提取日期列表
    const dates = latestRecords.map(r => {
      if (typeof r === 'string') return r;
      if (typeof r === 'object' && r !== null && 'date' in r) return (r as any).date;
      return '';
    });

    return dates.includes(today);
  }, []);

  const clearData = useCallback(() => {
    setRecords([]);
    storage.clear();
    window.dispatchEvent(new Event('checkin-data-updated'));
  }, []);

  const deleteToday = useCallback(() => {
    const today = getToday();
    const latestRecords = storage.getCheckinRecords();
    const filteredRecords = latestRecords.filter(r => {
      if (typeof r === 'string') return r !== today;
      if (typeof r === 'object' && r !== null && 'date' in r) return (r as any).date !== today;
      return true;
    });

    setRecords(filteredRecords);
    storage.saveCheckinRecords(filteredRecords);

    // 如果删除的是最后一条记录，清除 lastCheckin
    if (filteredRecords.length === 0) {
      storage.setLastCheckin('');
    } else {
      // 更新 lastCheckin 为最新记录的日期
      const latestDate = filteredRecords.reduce((latest: string, r: any) => {
        const date = typeof r === 'string' ? r : r.date;
        return date > latest ? date : latest;
      }, '');
      storage.setLastCheckin(latestDate);
    }

    window.dispatchEvent(new Event('checkin-data-updated'));
  }, []);

  const refreshRecords = useCallback(() => {
    const latestRecords = storage.getCheckinRecords();
    setRecords(latestRecords);
  }, []);

  return {
    records,
    checkin,
    hasCheckedToday,
    clearData,
    deleteToday,
    refreshRecords
  };
};
