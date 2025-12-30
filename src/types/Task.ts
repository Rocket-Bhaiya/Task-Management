export interface Task {
  id: string;
  name: string;
  timeSpent: number; // in seconds
  isRunning: boolean;
  createdAt: string;
  completed: boolean;
}