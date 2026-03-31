import { useState } from "react";
import { useEffect } from "react";
import type { Task } from "./types/task";
import TaskInput from "./components/TaskInput";
import TaskItem from "./components/TaskItem";
import TaskList from "./components/TaskList";
import Filter from "./components/Filter";



function App (){

const [tasks, setTasks] = useState<Task[]>(() => {
  const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : [];
});
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

  const [filter, setfilter] = useState<"all" | "completed" | "pending" > ("all");
 
 const addTask = (title: string, priority: "Low" | "Medium" | "High", dueDate: string) => {
  const newTask: Task = {
    id: Date.now().toString(),
    title,
    completed: false,
    priority,   
    dueDate,
  };

  setTasks([...tasks, newTask]);
};


const TaskComplete = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (id: string, newTitle: string) => {
  setTasks(
    tasks.map((task) =>
      task.id === id ? { ...task, title: newTitle } : task
    )
  );
};

const filteredTasks = tasks.filter((task) => {
  if (filter === "completed") return task.completed;
  if (filter === "pending") return !task.completed;
  return true;
});

  return (
    <>
    <div className="app-container">
    <h1>Smart Task Manager</h1>

    <TaskInput addTask={addTask}/>
    <TaskList 
    tasks={filteredTasks}
    complete={TaskComplete}   
    deleteTask={deleteTask}
    editTask={editTask}
/>
</div>
  <Filter setFilter={setfilter} />

  

</>
  )
}

export default App

