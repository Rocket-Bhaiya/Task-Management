import React, { useState, useEffect } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import TaskDashboard from './TaskDashboard';
import { Task } from '../types/Task';

const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [activeTab, setActiveTab] = useState<'tasks' | 'dashboard'>('tasks');

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskName: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      name: taskName,
      timeSpent: 0, // in seconds
      isRunning: false,
      createdAt: new Date().toISOString(),
      completed: false
    };
    setTasks([...tasks, newTask]);
  };

  const updateTaskTime = (id: string, time: number) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, timeSpent: task.timeSpent + time } : task
    ));
  };

  const toggleTaskTimer = (id: string) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        // Pause all other running tasks when starting a new one
        if (!task.isRunning) {
          setTasks(prevTasks => 
            prevTasks.map(t => 
              t.isRunning && t.id !== id ? { ...t, isRunning: false } : t
            )
          );
        }
        return { ...task, isRunning: !task.isRunning };
      }
      return task;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const completeTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: true, isRunning: false } : task
    ));
  };

  return (
    <div className="task-manager">
      <div className="tabs">
        <button 
          className={activeTab === 'tasks' ? 'active' : ''} 
          onClick={() => setActiveTab('tasks')}
        >
          Tasks
        </button>
        <button 
          className={activeTab === 'dashboard' ? 'active' : ''} 
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
      </div>

      {activeTab === 'tasks' ? (
        <div className="tasks-section">
          <TaskForm onAddTask={addTask} />
          <TaskList 
            tasks={tasks} 
            onUpdateTaskTime={updateTaskTime}
            onToggleTaskTimer={toggleTaskTimer}
            onDeleteTask={deleteTask}
            onCompleteTask={completeTask}
          />
        </div>
      ) : (
        <TaskDashboard tasks={tasks} />
      )}
    </div>
  );
};

export default TaskManager;