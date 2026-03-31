import { useState } from "react";
import type { Task } from "../types/task";

interface Props {
  task: Task;
  complete: (id: string) => void;
  deleteTask: (id: string) => void;
  editTask: (id: string, newTitle: string) => void;
}

const TaskItem = ({ task, complete, deleteTask, editTask }: Props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  const SaveTask = () => {
    if (!newTitle.trim()) return;
    editTask(task.id, newTitle);
    setIsEditing(false);
  };

  return (
    <div className={`task ${task.completed ? "completed" : ""}`}>
      
      {isEditing ? (
        <>
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <button onClick={SaveTask}>Save</button>
        </>
      ) : (
        <>
          <span>
            {task.title} - {task.priority} - {task.dueDate}
          </span>

          <div>
            {!task.completed && (
              <button onClick={() => complete(task.id)}>
                Completed
              </button>
            )}

            <button onClick={() => deleteTask(task.id)}>
              Delete
            </button>

            <button onClick={() => setIsEditing(true)}>
              Edit
            </button>
          </div>
        </>
      )}
      
    </div>
  );
};

export default TaskItem;
