import { useEffect, useState } from "react";
import "./App.css";
import ModalBox from "./ModalBox";
import { updateTodoApi } from "./updateTodo";
import { deleteTodoApi } from "./deleteTodo";

const LIMIT = 3;

export default function App() {
  const [todos, setTodos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [inputText, setInputText] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);

  const fetchTodos = async () => {
    setLoading(true);
    try {
      const skip = page * LIMIT;

      const res = await fetch(
        `https://dummyjson.com/todos?limit=${LIMIT}&skip=${skip}`
      );
      
      const data = await res.json();

      setTodos(data.todos);
      setTotal(data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [page]);

const handleApply = async () => {
  if (!inputText.trim()) return;
  setLoading(true);
  try {
    const updatedTodo = await updateTodoApi(editId, inputText);

    setTodos((prev) =>
      prev.map((t) =>
        t.id === editId ? updatedTodo : t
      )
    );
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
    setShowModal(false);   
    setEditId(null);
    setInputText("");
  }
};

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await deleteTodoApi(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div className="app">
      <h2>TODO LIST</h2>

      {loading && <p>Loading...</p>}

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.todo}</span>

            <div>
              <button
                onClick={() => {
                  setEditId(todo.id);
                  setInputText(todo.todo);
                  setShowModal(true);
                }}
              >
                Edit
              </button>

              <button onClick={() => handleDelete(todo.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="pagination">
        <button
          disabled={page === 0}
          onClick={() => setPage((p) => p - 1)}
        >
          Prev
        </button>

        <span>
          Page {page + 1} / {totalPages}
        </span>

        <button
          disabled={page + 1 >= totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>

      {showModal && (
        <ModalBox
          inputText={inputText}
          setInputText={setInputText}
          onCancel={() => setShowModal(false)}
          onUpdate={handleApply}
        />
      )}
    </div>
  );
}