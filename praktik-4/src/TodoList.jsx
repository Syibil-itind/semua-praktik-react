import React, { useState, useMemo } from 'react';
import './TodoList.css'; // Kita akan buat file CSS ini selanjutnya

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  // --- Handler Fungsi ---

  // Menambah todo baru
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') {
      alert('Todo tidak boleh kosong!');
      return;
    }
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };

    setTodos(prevTodos => [newTodo, ...prevTodos]);
    setInputValue(''); // Reset input field
  };

  // Menghapus todo
  const handleDeleteTodo = (id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  // Mengubah status completed (toggle)
  const handleToggleComplete = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // --- Logika Turunan (Derived Logic) ---

  // Memoize statistik agar tidak dihitung ulang di setiap render
  const stats = useMemo(() => {
    const totalTodos = todos.length;
    const activeTodos = todos.filter(todo => !todo.completed).length;
    return { totalTodos, activeTodos };
  }, [todos]);

  // Memoize list todo yang sudah difilter
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      case 'all':
      default:
        return todos;
    }
  }, [todos, filter]);


  // --- Render JSX ---
  return (
    <div className="todo-container">
      <h2>My Todo List</h2>

      {/* Form Input */}
      <form onSubmit={handleAddTodo} className="todo-form">
        <input
          type="text"
          className="todo-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Apa yang akan kamu lakukan?"
        />
        <button type="submit" className="todo-add-btn">Tambah</button>
      </form>

      {/* Kontrol Filter dan Statistik */}
      <div className="todo-controls">
        <div className="todo-filters">
          <button
            onClick={() => setFilter('all')}
            className={filter === 'all' ? 'active' : ''}
          >
            Semua
          </button>
          <button
            onClick={() => setFilter('active')}
            className={filter === 'active' ? 'active' : ''}
          >
            Aktif
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={filter === 'completed' ? 'active' : ''}
          >
            Selesai
          </button>
        </div>
        <div className="todo-stats">
          <p>Total: <strong>{stats.totalTodos}</strong></p>
          <p>Aktif: <strong>{stats.activeTodos}</strong></p>
        </div>
      </div>

      {/* List Todo */}
      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <p className="no-todos">
            {filter === 'completed' ? 'Belum ada tugas selesai.' : 'Tidak ada tugas.'}
          </p>
        ) : (
          filteredTodos.map(todo => (
            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleComplete(todo.id)}
              />
              <span className="todo-text">{todo.text}</span>
              <button
                onClick={() => handleDeleteTodo(todo.id)}
                className="todo-delete-btn"
              >
                Hapus
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TodoList;