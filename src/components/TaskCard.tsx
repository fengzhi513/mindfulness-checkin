import { MeritTask } from '../types';

interface TaskCardProps {
  task: MeritTask;
  onSelect: () => void;
}

export const TaskCard = ({ task, onSelect }: TaskCardProps) => {
  return (
    <div
      onClick={onSelect}
      className="task-card"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '16px',
        padding: '24px',
        color: 'white',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.5)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
      }}
    >
      <div style={{ fontSize: '48px', marginBottom: '12px' }}>{task.icon}</div>
      <h3 style={{ fontSize: '24px', marginBottom: '8px', margin: '0' }}>{task.title}</h3>
      <p style={{ fontSize: '14px', opacity: 0.9, lineHeight: 1.6, margin: '8px 0 0 0' }}>
        {task.description}
      </p>
    </div>
  );
};
