import React from 'react';
import TaskTimer from './TaskTimer';
import { Task } from '../types/Task';

interface TaskItemProps {
  task: Task;
  onUpdateTaskTime: (id: string, time: number) => void;
  onToggleTaskTimer: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onCompleteTask: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onUpdateTaskTime,
  onToggleTaskTimer,
  onDeleteTask,
  onCompleteTask
}) => {
  const formatTime = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-info">
        <h3>{task.name}</h3>
        <div className="time-spent">Time spent: {formatTime(task.timeSpent)}</div>
      </div>
      
      <div className="task-actions">
        <TaskTimer
          taskId={task.id}
          isRunning={task.isRunning}
          timeSpent={task.timeSpent}
          onToggleTimer={() => onToggleTaskTimer(task.id)}
          onUpdateTaskTime={onUpdateTaskTime}
        />
        
        {!task.completed && (
          <button 
            className="complete-btn" 
            onClick={() => onCompleteTask(task.id)}
          >
            Complete
          </button>
        )}
        
        <button 
          className="delete-btn" 
          onClick={() => onDeleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TaskItem;