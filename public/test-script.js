// Test script for Task Time Tracker application

console.log('Testing Task Time Tracker application...');

// Test 1: Check if main elements are present
function testMainElements() {
  const title = document.querySelector('.App-header h1');
  if (title && title.textContent.includes('Task Time Tracker')) {
    console.log('✓ Title element found');
  } else {
    console.error('✗ Title element not found');
  }

  const tabs = document.querySelectorAll('.tabs button');
  if (tabs.length >= 2) {
    console.log('✓ Tabs found:', Array.from(tabs).map(tab => tab.textContent));
  } else {
    console.error('✗ Tabs not found');
  }
}

// Test 2: Check if task form is present
function testTaskForm() {
  const taskInput = document.querySelector('.task-input');
  const addButton = document.querySelector('.add-task-btn');
  
  if (taskInput) {
    console.log('✓ Task input found');
  } else {
    console.error('✗ Task input not found');
  }
  
  if (addButton) {
    console.log('✓ Add task button found');
  } else {
    console.error('✗ Add task button not found');
  }
}

// Test 3: Check if task list is present
function testTaskList() {
  const taskList = document.querySelector('.task-list');
  if (taskList) {
    console.log('✓ Task list found');
  } else {
    console.error('✗ Task list not found');
  }
}

// Run tests
testMainElements();
testTaskForm();
testTaskList();

console.log('Application structure tests completed.');