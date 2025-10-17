import React, { useState } from "react";
export default function Todo() {
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (tasks.includes(inputValue)) {
      alert("Data already exists");
    } else if (inputValue.trim() !== "") {
      const newTasks = [...tasks, inputValue.trim()];
      setTasks(newTasks);
      localStorage.setItem("Tasks", JSON.stringify(newTasks));
      setInputValue("");
    }
  };

  const clearTask = () => {
    setTasks([]);
    localStorage.removeItem("Tasks");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white  rounded-md">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
        TO-DO-APP
      </h1>
      <div className="flex mb-4 gap-2">
        <input
          className=" border flex-grow border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          type="text"
          placeholder="Enter your task"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          onClick={addTask}
        >
          Add
        </button>
      </div>
      <button
        className="w-full mb-4 py-2 bg-red-500 rounded-md text-white hover:bg-red-600 transition"
        onClick={clearTask}
      >
        Clear All
      </button>
      <ul className="list-disc list-inside text-gray-700">
        {tasks.map((task, index) => (
          <li key={index} className="py-1 border-b border-gray-200">
            {task}
          </li>
        ))}
      </ul>
    </div>
  );
}
