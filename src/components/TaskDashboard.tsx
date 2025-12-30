import React from 'react';
import { Task } from '../types/Task';

interface TaskDashboardProps {
  tasks: Task[];
}

const TaskDashboard: React.FC<TaskDashboardProps> = ({ tasks }) => {
  // Calculate statistics
  const totalTimeSpent = tasks.reduce((total, task) => total + task.timeSpent, 0);
  const completedTasks = tasks.filter(task => task.completed).length;
  const activeTasks = tasks.filter(task => !task.completed).length;
  const totalTasks = tasks.length;

  // Format time in hours, minutes, seconds
  const formatTime = (seconds: number): string => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate completion percentage
  const completionPercentage = totalTasks > 0 
    ? Math.round((completedTasks / totalTasks) * 100) 
    : 0;

  return (
    <div className="dashboard">
      <h2>Productivity Dashboard</h2>
      
      <div className="stats-container">
        <div className="stat-card">
          <h3>Total Time Tracked</h3>
          <p className="stat-value">{formatTime(totalTimeSpent)}</p>
        </div>
        
        <div className="stat-card">
          <h3>Tasks Completed</h3>
          <p className="stat-value">{completedTasks}</p>
        </div>
        
        <div className="stat-card">
          <h3>Active Tasks</h3>
          <p className="stat-value">{activeTasks}</p>
        </div>
        
        <div className="stat-card">
          <h3>Completion Rate</h3>
          <p className="stat-value">{completionPercentage}%</p>
        </div>
      </div>

      {tasks.length > 0 && (
        <div className="progress-section">
          <h3>Task Completion Progress</h3>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
          <p>{completedTasks} of {totalTasks} tasks completed</p>
        </div>
      )}

      <div className="task-breakdown">
        <h3>Task Breakdown by Time</h3>
        <ul>
          {tasks
            .sort((a, b) => b.timeSpent - a.timeSpent)
            .map(task => (
              <li key={task.id} className="task-breakdown-item">
                <span className="task-name">{task.name}</span>
                <span className="task-time">{formatTime(task.timeSpent)}</span>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
};

export default TaskDashboard;