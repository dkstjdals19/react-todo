import { useState, useEffect } from "react";

type TodoItem = {
  text: string;
  completed: boolean;
};

export default function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState<TodoItem[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const handleAddOrEdit = () => {
    if (!input) return;

    if (editingIndex !== null) {
      const newTodos = [...todos];
      newTodos[editingIndex].text = input;
      setTodos(newTodos);
      setEditingIndex(null);
    } else {
      setTodos([...todos, { text: input, completed: false }]);
    }

    setInput("");
  };

  // todos 변경 시 localStorage 저장
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8 sm:p-12">
        {/* 제목 */}
        <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-800 mb-8 sm:mb-10 text-center">
          Todo App
        </h1>

        {/* 입력창 + 버튼 */}
        <div className="flex flex-col sm:flex-row mb-6 sm:mb-8 gap-2">
          <input
            placeholder="할 일을 입력하세요."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddOrEdit();
            }}
            className="flex-1 px-4 py-3 sm:py-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 text-gray-700 text-base sm:text-lg"
          />
          <button
            onClick={handleAddOrEdit}
            className="bg-purple-500 hover:bg-purple-600 text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-2xl transition-colors shadow-md text-base sm:text-lg"
          >
            {editingIndex !== null ? "수정 완료" : "등록"}
          </button>
        </div>

        {/* Todo 리스트 */}
        <ul className="space-y-4 max-h-96 overflow-y-auto">
          {todos.map((todo, index) => (
            <li
              key={index}
              className="bg-purple-50 p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-sm hover:shadow-md transition-shadow text-base sm:text-lg"
            >
              <div className="flex items-center flex-1 gap-3 mb-2 sm:mb-0">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => {
                    const newTodos = [...todos];
                    newTodos[index].completed = !newTodos[index].completed;
                    setTodos(newTodos);
                  }}
                  className="w-5 h-5"
                />
                <span
                  className={`${
                    todo.completed ? "line-through text-gray-400" : ""
                  } break-words`}
                >
                  {todo.text}
                </span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setInput(todo.text);
                    setEditingIndex(index);
                  }}
                  className="px-3 py-1 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-600 font-semibold transition-colors"
                >
                  ✎
                </button>
                <button
                  onClick={() =>
                    setTodos(todos.filter((_, i) => i !== index))
                  }
                  className="px-3 py-1 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 font-semibold transition-colors"
                >
                  X
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
