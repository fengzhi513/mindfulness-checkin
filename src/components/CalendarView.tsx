import { useProgress } from '../hooks/useProgress';
import { formatDate } from '../utils/dateUtils';

export const CalendarView = () => {
  const { records, checkinDates } = useProgress();

  // 创建日期到打卡记录的映射
  const recordMap = new Map(records.map(r => [r.date, r]));

  // 获取最近30天的日期
  const getRecentDays = () => {
    const days = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const recentDays = getRecentDays();

  return (
    <div
      style={{
        background: 'white',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
      }}
    >
      <h3 style={{ fontSize: '18px', marginBottom: '16px', margin: 0 }}>📅 最近30天打卡记录</h3>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '8px',
        }}
      >
        {['日', '一', '二', '三', '四', '五', '六'].map((day) => (
          <div
            key={day}
            style={{
              textAlign: 'center',
              fontSize: '12px',
              color: '#666',
              fontWeight: 500,
              marginBottom: '8px',
            }}
          >
            {day}
          </div>
        ))}
        {recentDays.map((date) => {
          const isCheckedIn = checkinDates.includes(date);
          const dateObj = new Date(date);
          const dayOfMonth = dateObj.getDate();
          const isToday = date === new Date().toISOString().split('T')[0];
          const record = recordMap.get(date);

          return (
            <div
              key={date}
              title={isCheckedIn ? `${formatDate(date)}: ${record?.taskTitle}` : formatDate(date)}
              style={{
                aspectRatio: '1',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                fontWeight: isToday ? 'bold' : 'normal',
                background: isCheckedIn
                  ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                  : isToday
                  ? '#e0e7ff'
                  : '#f3f4f6',
                color: isCheckedIn ? 'white' : '#374151',
                cursor: 'pointer',
                transition: 'transform 0.2s',
                padding: '4px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <div>{dayOfMonth}</div>
              {isCheckedIn && record && (
                <div style={{ fontSize: '10px', marginTop: '2px', opacity: 0.9, textAlign: 'center' }}>
                  {record.taskTitle}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
