import React from 'react';
import TaskManager from './components/TaskManager';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Task Time Tracker</h1>
      </header>
      <main>
        <TaskManager />
      </main>
    </div>
  );
}

export default App;
