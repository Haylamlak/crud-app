import { useState } from "react";
import {type Task } from "./types/task";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // EDIT STATE
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // CREATE
  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  // DELETE
  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // TOGGLE COMPLETE
  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // START EDIT
  const startEdit = (task: Task) => {
    setEditingTask(task);
  };

  // SAVE EDIT
  const saveEdit = (updatedTitle: string) => {
    if (!editingTask) return;

    setTasks(
      tasks.map((task) =>
        task.id === editingTask.id
          ? { ...task, title: updatedTitle }
          : task
      )
    );

    setEditingTask(null);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-gray-900 p-6 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-bold text-center text-cyan-400 mb-6">
          CRUD Task Manager
        </h1>

        {/* FORM (Create OR Edit) */}
        <TaskForm
          addTask={addTask}
          editingTask={editingTask}
          saveEdit={saveEdit}
        />

        {/* TASK LIST */}
        <TaskList
          tasks={tasks}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
          startEdit={startEdit}
        />
      </div>
    </div>
  );
}

export default App;