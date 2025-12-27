import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { useState } from "react";
import { TodoProvider, useTodos } from "./todoprovider";

function Home() {
  const [text, setText] = useState("");
  const [todos, addTodo, toggleTodo, removeTodo] = useTodos();

  const submitHandler = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText("");
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Welcome to the Todo App</h1>

      <form onSubmit={submitHandler}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter todo"
        />
        <button type="submit">Add Todo</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {todo.text}
            </span>
            <button onClick={() => removeTodo(todo.id)}> X </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
]);

function App() {
  return (
    <TodoProvider>
      <RouterProvider router={router} />
    </TodoProvider>
  );
}

export default App;