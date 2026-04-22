import { useState } from "react";
import { FaEdit } from "react-icons/fa";

export default function EditTodo({ todo }) {
  const [open, setOpen] = useState(false);
  const [description, setDescription] = useState(todo.description);

  const updateDescription = async (e) => {
    e.preventDefault();
    try {
      const body = { description };
      const response = await fetch(
        `http://localhost:5000/todos/${todo.todo_id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        },
      );
      window.location = "/";
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <button onClick={() => setOpen(true)}>
        <FaEdit />
      </button>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50"
          onClick={() => setDescription(todo.description)}
        >
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          ></div>

          {/* Modal Content */}
          <div className="relative bg-white w-full max-w-md rounded-2xl shadow-lg p-6 z-10">
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            ></button>

            {/* Title */}
            <h2 className="text-lg font-semibold mb-1">Edit Box</h2>
            <p className="text-gray-500 text-sm mb-4">Edit your task</p>

            {/* Form */}
            <form className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold mb-1"></label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              {/* Button */}
              <button
                className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
                onClick={(e) => updateDescription(e)}
              >
                Edit
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
