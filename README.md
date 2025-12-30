# Task Time Tracker

A React-based task management application that helps you track time spent on different tasks. This application allows you to create tasks, start/pause timers for each task, track time spent, and visualize your productivity through a dashboard.

## Features

- **Task Creation**: Add new tasks with custom names
- **Timer Functionality**: Start/pause timers for individual tasks
- **Time Tracking**: Automatically track time spent on each task
- **Task Management**: Mark tasks as complete or delete them
- **Productivity Dashboard**: Visualize your task completion and time spent
- **Local Storage**: All tasks are saved in your browser's local storage
- **Responsive Design**: Works well on both desktop and mobile devices

## How to Use

1. **Add a Task**: Enter a task name in the input field and click "Add Task"
2. **Track Time**: Click the "Start" button next to a task to begin timing
3. **Pause Timer**: Click "Pause" to stop the timer for a task
4. **Complete Task**: Click "Complete" when you finish a task
5. **Delete Task**: Click "Delete" to remove a task
6. **View Dashboard**: Switch to the Dashboard tab to see productivity statistics

## Dashboard Metrics

- **Total Time Tracked**: Sum of time spent on all tasks
- **Tasks Completed**: Number of tasks marked as complete
- **Active Tasks**: Number of tasks still in progress
- **Completion Rate**: Percentage of tasks completed
- **Task Breakdown**: List of tasks sorted by time spent

## Technical Details

- Built with React and TypeScript
- Uses React hooks for state management
- Implements local storage for data persistence
- Responsive design with CSS Grid and Flexbox
- Component-based architecture

## Project Structure

```
src/
├── components/
│   ├── TaskManager.tsx
│   ├── TaskForm.tsx
│   ├── TaskList.tsx
│   ├── TaskItem.tsx
│   ├── TaskTimer.tsx
│   └── TaskDashboard.tsx
├── types/
│   └── Task.ts
├── App.tsx
├── App.css
└── index.tsx
```

## Installation and Setup

1. Clone or download the project
2. Run `npm install` to install dependencies
3. Run `npm start` to start the development server
4. Open `http://localhost:3000` in your browser

## Browser Compatibility

The application works in all modern browsers that support React and localStorage.

## License

This project is open source and available under the MIT License.