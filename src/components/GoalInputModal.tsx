import { useState } from 'react';

interface GoalInputModalProps {
  isOpen: boolean;
  taskTitle: string;
  onSubmit: (goal: string) => void;
  onCancel: () => void;
}

export const GoalInputModal = ({ isOpen, taskTitle, onSubmit, onCancel }: GoalInputModalProps) => {
  const [goal, setGoal] = useState('');

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (goal.trim() && goal.length <= 30) {
      onSubmit(goal.trim());
      setGoal('');
    }
  };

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
      }}
      onClick={onCancel}
    >
      <div
        style={{
          background: 'white',
          borderRadius: '16px',
          padding: '32px',
          maxWidth: '400px',
          width: '90%',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 style={{ fontSize: '20px', marginBottom: '16px', margin: 0 }}>
          设定目标
        </h3>
        <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '16px', margin: 0 }}>
          今日{taskTitle}的目标（30字以内）
        </p>
        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          maxLength={30}
          placeholder="请输入目标..."
          autoFocus
          style={{
            width: '100%',
            padding: '12px',
            border: '2px solid #e5e7eb',
            borderRadius: '8px',
            fontSize: '14px',
            marginBottom: '16px',
            outline: 'none',
          }}
          onFocus={(e) => e.currentTarget.style.borderColor = '#667eea'}
          onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
        />
        <div
          style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'flex-end',
          }}
        >
          <button
            onClick={onCancel}
            style={{
              padding: '10px 24px',
              background: '#f3f4f6',
              color: '#374151',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            取消
          </button>
          <button
            onClick={handleSubmit}
            disabled={!goal.trim()}
            style={{
              padding: '10px 24px',
              background: goal.trim() ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#d1d5db',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: goal.trim() ? 'pointer' : 'not-allowed',
            }}
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );
};
