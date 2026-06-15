import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';
import { saveTodos, loadTodos } from './services/storage';
import { Todo } from './interfaces/Todo';

function App() {
  const [todos, setTodos] = useState([]);

  // Sayfa açılınca LocalStorage'dan verileri yükle
  useEffect(() => {
    const savedTodos = loadTodos();
    setTodos(savedTodos);
  }, []);

  // EKLE işlemi
  const addTodo = (text) => {
    const newTodo = new Todo(Date.now(), text);
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    saveTodos(updatedTodos);
  };

  // GÜNCELLE işlemi
  const updateTodo = (id, newText) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    );
    setTodos(updatedTodos);
    saveTodos(updatedTodos);
  };

  // SİL işlemi
  const deleteTodo = (id) => {
    const updatedTodos = todos.filter(todo => todo.id !== id);
    setTodos(updatedTodos);
    saveTodos(updatedTodos);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          📝 Yapılacaklar Listesi
        </h1>
        
        {/* Ekleme Formu */}
        <TodoForm onAdd={addTodo} />
        
        {/* Liste Başlığı */}
        <div className="mb-4">
          <span className="text-gray-600">
            Toplam: {todos.length} görev
          </span>
        </div>
        
        {/* Listeleme */}
        <div>
          {todos.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              Henüz görev eklenmedi. Yukarıdan ekleme yapabilirsiniz.
            </div>
          ) : (
            todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onUpdate={updateTodo}
                onDelete={deleteTodo}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;