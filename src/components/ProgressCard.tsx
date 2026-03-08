import { useEffect, useState } from 'react';
import { storage } from '../utils/storage';
import { calculateStreak, calculateLongestStreak } from '../utils/dateUtils';

export const ProgressCard = () => {
  const [progress, setProgress] = useState({
    totalDays: 0,
    currentStreak: 0,
    longestStreak: 0
  });

  useEffect(() => {
    const updateProgress = () => {
      const records = storage.getCheckinRecords();
      const checkinDates = records.map(r => r.date);
      setProgress({
        totalDays: records.length,
        currentStreak: calculateStreak(checkinDates),
        longestStreak: calculateLongestStreak(checkinDates)
      });
    };

    updateProgress();

    // 监听自定义事件和 localStorage 变化
    const handleUpdate = () => {
      updateProgress();
    };

    window.addEventListener('checkin-data-updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('checkin-data-updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        borderRadius: '16px',
        padding: '24px',
        color: 'white',
        marginBottom: '24px',
        boxShadow: '0 4px 15px rgba(240, 147, 251, 0.4)',
      }}
    >
      <h2 style={{ fontSize: '20px', margin: '0 0 16px 0', fontWeight: 600 }}>
        📊 我的進度
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '4px' }}>
            {progress.totalDays}
          </div>
          <div style={{ fontSize: '14px', opacity: 0.9 }}>累计天数</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '4px' }}>
            {progress.currentStreak}
          </div>
          <div style={{ fontSize: '14px', opacity: 0.9 }}>当前连续</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '4px' }}>
            {progress.longestStreak}
          </div>
          <div style={{ fontSize: '14px', opacity: 0.9 }}>最长连续</div>
        </div>
      </div>
    </div>
  );
};
