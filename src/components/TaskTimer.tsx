import React, { useEffect, useRef } from 'react';

interface TaskTimerProps {
  taskId: string;
  isRunning: boolean;
  timeSpent: number;
  onToggleTimer: () => void;
  onUpdateTaskTime: (id: string, time: number) => void;
}

const TaskTimer: React.FC<TaskTimerProps> = ({
  taskId,
  isRunning,
  timeSpent,
  onToggleTimer,
  onUpdateTaskTime
}) => {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        onUpdateTaskTime(taskId, 1); // Increment by 1 second
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, taskId, onUpdateTaskTime]);

  const formatTime = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="task-timer">
      <div className="timer-display">{formatTime(timeSpent)}</div>
      <button 
        className={`timer-btn ${isRunning ? 'pause' : 'start'}`}
        onClick={onToggleTimer}
      >
        {isRunning ? 'Pause' : 'Start'}
      </button>
    </div>
  );
};

export default TaskTimer;