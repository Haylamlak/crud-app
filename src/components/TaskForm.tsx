import { useEffect, useState } from "react";
import {type Task } from "../types/task";

interface Props {
  addTask: (title: string) => void;
  editingTask: Task | null;
  saveEdit: (title: string) => void;
}

function TaskForm({ addTask, editingTask, saveEdit }: Props) {
  const [title, setTitle] = useState("");

  // When editing task changes → fill input
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    if (editingTask) {
      saveEdit(title);
    } else {
      addTask(title);
    }

    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter a task..."
        className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-cyan-400"
      />

      <button
        type="submit"
        className={`px-4 py-2 rounded-lg font-semibold ${
          editingTask
            ? "bg-yellow-500 hover:bg-yellow-600"
            : "bg-cyan-500 hover:bg-cyan-600"
        }`}
      >
        {editingTask ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default TaskForm;