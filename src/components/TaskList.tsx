import type { Task } from "../types/task";
import TaskItem from "./TaskItem";

interface Props {
  tasks: Task[];
  complete: (id: string) => void;
  deleteTask: (id: string) => void;
  editTask: (id: string, newTitle: string) => void;
}

function TaskList({ tasks, complete, deleteTask, editTask }: Props) {

  if (tasks.length === 0) {
    return (
      <div>
        <h2>Tasks</h2>
        <p>You don't have any task...</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Tasks</h2>

      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          complete={complete}
          deleteTask={deleteTask}
          editTask={editTask}
        />
      ))}

    </div>
  );
}

export default TaskList;