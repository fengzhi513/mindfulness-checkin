import { useEffect, useState } from 'react';
import { storage } from '../utils/storage';

interface RecordsDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MAX_DISPLAY_RECORDS = 30;

export const RecordsDetailModal = ({ isOpen, onClose }: RecordsDetailModalProps) => {
  const [records, setRecords] = useState<Record<string, any>[]>([]);

  useEffect(() => {
    const updateRecords = () => {
      const latestRecords = storage.getCheckinRecords();
      setRecords(latestRecords.sort((a, b) => b.timestamp - a.timestamp));
    };

    if (isOpen) {
      updateRecords();
    }

    // 监听自定义事件和 localStorage 变化
    const handleUpdate = () => {
      updateRecords();
    };

    window.addEventListener('checkin-data-updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('checkin-data-updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, [isOpen]);

  // 只显示最近30条记录
  const displayRecords = records.slice(0, MAX_DISPLAY_RECORDS);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'white',
          borderRadius: '16px',
          padding: '32px',
          maxWidth: '600px',
          width: '100%',
          maxHeight: '80vh',
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2
          style={{
            fontSize: '28px',
            textAlign: 'center',
            marginBottom: '8px',
            margin: 0,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          善，你真棒！
        </h2>
        <p
          style={{
            fontSize: '14px',
            color: '#6b7280',
            textAlign: 'center',
            marginBottom: '24px',
            margin: 0,
          }}
        >
          最近30条记录
        </p>
        <div
          style={{
            overflowY: 'auto',
            flex: 1,
            marginBottom: '16px',
          }}
        >
          {displayRecords.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '48px',
                color: '#9ca3af',
              }}
            >
              暂无打卡记录
            </div>
          ) : (
            displayRecords.map((record, index) => (
              <div
                key={record.date}
                style={{
                  padding: '16px',
                  marginBottom: index < displayRecords.length - 1 ? '12px' : '0',
                  background: '#f9fafb',
                  borderRadius: '12px',
                  borderLeft: '4px solid #667eea',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '8px',
                  }}
                >
                  <div style={{ fontSize: '14px', color: '#6b7280' }}>
                    {new Date(record.date).toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                  <div
                    style={{
                      fontSize: '16px',
                      fontWeight: 600,
                      color: '#667eea',
                    }}
                  >
                    {record.taskTitle}
                  </div>
                </div>
                {record.goal && (
                  <div
                    style={{
                      fontSize: '14px',
                      color: '#374151',
                      marginTop: '8px',
                      background: 'white',
                      padding: '8px 12px',
                      borderRadius: '6px',
                    }}
                  >
                    📌 目标：{record.goal}
                  </div>
                )}
              </div>
            ))
          )}
          {records.length > MAX_DISPLAY_RECORDS && (
            <div
              style={{
                textAlign: 'center',
                padding: '12px',
                color: '#9ca3af',
                fontSize: '13px',
              }}
            >
              仅显示最近 {MAX_DISPLAY_RECORDS} 条记录
            </div>
          )}
        </div>
        <button
          onClick={onClose}
          style={{
            padding: '12px 32px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 600,
            cursor: 'pointer',
            width: '100%',
          }}
        >
          关闭
        </button>
      </div>
    </div>
  );
};
