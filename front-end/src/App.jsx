import React, { useEffect, useState } from "react";
import InputTodo from "../src/components/InputTodo";
import ListTodos from "../src/components/ListTodos";

function App() {
  const [todos, setTodos] = useState([]);

  const getTodos = async () => {
    try {
      const res = await fetch("http://localhost:5000/todos");
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <>
      <InputTodo refreshTodos={getTodos} />
      <ListTodos todos={todos} setTodos={setTodos} />
    </>
  );
}

export default App;