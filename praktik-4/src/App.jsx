import React, { useState } from 'react';
import './App.css';
import Counter from './Counter';
import UserForm from './UserForm';
import TodoList from './TodoList'; // 1. Import TodoList

function App() {
  // Atur state default ke 'counter' atau 'todo' jika Anda mau
  const [currentView, setCurrentView] = useState('counter');

  return (
    <div className="App">
      <header className="App-header">
        <h1>State Management dengan useState</h1>
        <nav className="nav-tabs">
          <button
            onClick={() => setCurrentView('counter')}
            className={currentView === 'counter' ? 'active' : ''}
          >
            Counter App
          </button>
          <button
            onClick={() => setCurrentView('form')}
            className={currentView === 'form' ? 'active' : ''}
          >
            User Form
          </button>
          {/* 2. Tambahkan Tombol Tab Ketiga */}
          <button
            onClick={() => setCurrentView('todo')}
            className={currentView === 'todo' ? 'active' : ''}
          >
            Todo List
          </button>
        </nav>
      </header>
      <main className="App-main">
        {/* 3. Tambahkan Render Bersyarat untuk TodoList */}
        {currentView === 'counter' && <Counter />}
        {currentView === 'form' && <UserForm />}
        {currentView === 'todo' && <TodoList />}
      </main>
      <footer className="App-footer">
        <p>Pertemuan 4 State Management Dasar</p>
      </footer>
    </div>
  );
}

export default App;