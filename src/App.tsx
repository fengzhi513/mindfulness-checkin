import { useState } from 'react';
import { useCheckin } from './hooks/useCheckin';
import { TaskCard } from './components/TaskCard';
import { ProgressCard } from './components/ProgressCard';
import { CalendarView } from './components/CalendarView';
import { SuccessModal } from './components/SuccessModal';
import { GoalInputModal } from './components/GoalInputModal';
import { RecordsDetailModal } from './components/RecordsDetailModal';
import { DEFAULT_MERIT_TASKS } from './data/tasks';

function App() {
  const { checkin, hasCheckedToday, deleteToday } = useCheckin();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showGoalInput, setShowGoalInput] = useState(false);
  const [showRecordsDetail, setShowRecordsDetail] = useState(false);
  const [selectedTask, setSelectedTask] = useState<{ id: string; title: string } | null>(null);

  const handleTaskSelect = (taskId: string, taskTitle: string) => {
    if (!hasCheckedToday()) {
      setSelectedTask({ id: taskId, title: taskTitle });
      setShowGoalInput(true);
    }
  };

  const handleGoalSubmit = (goal: string) => {
    if (selectedTask) {
      const success = checkin(selectedTask.id, selectedTask.title, goal);
      if (success) {
        setShowSuccess(true);
      }
      setShowGoalInput(false);
      setSelectedTask(null);
    }
  };

  const handleModalClose = () => {
    setShowSuccess(false);
  };

  const handleDeleteToday = () => {
    if (confirm('确定要删除今天的打卡记录吗？')) {
      deleteToday();
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        padding: '32px 20px',
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
        }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: '32px',
          }}
        >
          <h1
            style={{
              fontSize: '40px',
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              margin: '0 0 8px 0',
            }}
          >
            修行·打卡
          </h1>
          <p
            style={{
              fontSize: '16px',
              color: '#6b7280',
              margin: 0,
            }}
          >
            天道无亲，常与善人
          </p>
        </div>

        {/* Progress Card */}
        <ProgressCard />

        {/* Main Content */}
        {!showCalendar ? (
          <>
            <h2
              style={{
                fontSize: '20px',
                marginBottom: '16px',
                color: '#1f2937',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span>📜</span>
              {hasCheckedToday() ? '今日已完成' : '今日修行'}
            </h2>

            {hasCheckedToday() ? (
              <div
                style={{
                  background: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
                  borderRadius: '16px',
                  padding: '48px',
                  textAlign: 'center',
                  color: 'white',
                  boxShadow: '0 4px 15px rgba(132, 250, 176, 0.4)',
                }}
              >
                <div style={{ fontSize: '64px', marginBottom: '16px' }}>✅</div>
                <h3
                  style={{
                    fontSize: '24px',
                    marginBottom: '8px',
                    margin: '0',
                  }}
                >
                  今日修行已完成
                </h3>
                <p style={{ fontSize: '16px', opacity: 0.9, margin: 0 }}>
                  明日继续，积善成德
                </p>
                <button
                  onClick={handleDeleteToday}
                  style={{
                    marginTop: '16px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    color: 'white',
                    border: '2px solid rgba(255, 255, 255, 0.5)',
                    padding: '8px 24px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                  }}
                >
                  删除今日打卡
                </button>
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                  gap: '16px',
                }}
              >
                {DEFAULT_MERIT_TASKS.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onSelect={() => handleTaskSelect(task.id, task.title)}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <CalendarView />
        )}

        {/* Toggle Button */}
        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button
              onClick={() => setShowCalendar(!showCalendar)}
              style={{
                background: 'white',
                color: '#667eea',
                border: '2px solid #667eea',
                padding: '12px 32px',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#667eea';
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'white';
                e.currentTarget.style.color = '#667eea';
              }}
            >
              {showCalendar ? '← 返回修行' : '📅 查看打卡'}
            </button>
            <button
              onClick={() => setShowRecordsDetail(true)}
              style={{
                background: 'white',
                color: '#667eea',
                border: '2px solid #667eea',
                padding: '12px 32px',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#667eea';
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'white';
                e.currentTarget.style.color = '#667eea';
              }}
            >
              📋 查看记录
            </button>
          </div>
        </div>

      </div>

      {/* Success Modal */}
      <SuccessModal isOpen={showSuccess} onClose={handleModalClose} />

      {/* Goal Input Modal */}
      <GoalInputModal
        isOpen={showGoalInput}
        taskTitle={selectedTask?.title || ''}
        onSubmit={handleGoalSubmit}
        onCancel={() => {
          setShowGoalInput(false);
          setSelectedTask(null);
        }}
      />

      {/* Records Detail Modal */}
      <RecordsDetailModal
        isOpen={showRecordsDetail}
        onClose={() => setShowRecordsDetail(false)}
      />
    </div>
  );
}

export default App;
