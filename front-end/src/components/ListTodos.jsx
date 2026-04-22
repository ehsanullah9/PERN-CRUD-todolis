import React from "react";
import { FaTrash } from "react-icons/fa";
import Edittodo from "./Edittodo";

const ListTodos = ({ todos, setTodos }) => {

  const deletetodo = async (id) => {
    try {
      await fetch(`http://localhost:5000/todos/${id}`, {
        method: "DELETE",
      });

      // ✅ update UI instantly
      setTodos((prev) => prev.filter((t) => t.todo_id !== id));

    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto mt-4 px-4 bg-white shadow-lg rounded-2xl p-6">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white shadow-md rounded-xl overflow-hidden">
          <thead>
            <tr className="bg-gray-200 text-gray-700 text-left">
              <th className="p-3">Description</th>
              <th className="p-3 text-center">Edit</th>
              <th className="p-3 text-center">Delete</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(todos) && todos.length > 0 ? (
              todos.map((todolist) => (
                <tr
                  key={todolist.todo_id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="p-3">{todolist.description}</td>

                  <td className="p-3 text-center">
                    <Edittodo todo={todolist} />
                  </td>

                  <td className="p-3 text-center">
                    <button
                      onClick={() => deletetodo(todolist.todo_id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center p-4 text-gray-500">
                  No todos found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListTodos;