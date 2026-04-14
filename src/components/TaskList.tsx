import {type Task } from "../types/task";

interface Props {
  tasks: Task[];
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
  startEdit: (task: Task) => void;
}

function TaskList({
  tasks,
  deleteTask,
  toggleTask,
  startEdit,
}: Props) {
  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex justify-between items-center bg-gray-800 p-3 rounded-lg"
        >
          {/* TITLE */}
          <span
            onClick={() => toggleTask(task.id)}
            className={`cursor-pointer ${
              task.completed ? "line-through text-gray-400" : ""
            }`}
          >
            {task.title}
          </span>

          {/* ACTIONS */}
          <div className="flex gap-2">
            <button
              onClick={() => startEdit(task)}
              className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 rounded-lg"
            >
              Edit
            </button>

            <button
              onClick={() => deleteTask(task.id)}
              className="px-3 py-1 bg-red-500 hover:bg-red-600 rounded-lg"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;