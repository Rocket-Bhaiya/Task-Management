import React from 'react';
import TaskItem from './TaskItem';
import { Task } from '../types/Task';

interface TaskListProps {
  tasks: Task[];
  onUpdateTaskTime: (id: string, time: number) => void;
  onToggleTaskTimer: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onCompleteTask: (id: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onUpdateTaskTime,
  onToggleTaskTimer,
  onDeleteTask,
  onCompleteTask
}) => {
  return (
    <div className="task-list">
      <h2>Your Tasks</h2>
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks yet. Add a new task to get started!</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onUpdateTaskTime={onUpdateTaskTime}
              onToggleTaskTimer={onToggleTaskTimer}
              onDeleteTask={onDeleteTask}
              onCompleteTask={onCompleteTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;