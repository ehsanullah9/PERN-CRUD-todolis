import React, { useState } from "react";
import toast from "react-hot-toast";

const InputTodo = ({ refreshTodos }) => {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const OnsubmitForm = async (e) => {
    e.preventDefault();

    if (!description.trim()) {
      return toast.error("Input must have value");
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });

      const data = await response.json();

      toast.success(data.message || "Todo added");

      setDescription("");

      // ✅ refresh list instantly
      refreshTodos();

    } catch (error) {
      console.error(error.message);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-h-screen px-4">
      <div className="w-full sticky top-0 max-w-3xl mx-auto mt-8 bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-3xl font-semibold text-center text-gray-800 mb-6">
          PERN Todo
        </h1>

        <form onSubmit={OnsubmitForm} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter your task..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full p-3 rounded-xl text-white font-medium transition 
              ${
                loading
                  ? "bg-green-300 cursor-not-allowed"
                  : "bg-green-500 hover:bg-green-600 active:scale-95"
              }`}
          >
            {loading ? "Adding..." : "Add Todo"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default InputTodo;