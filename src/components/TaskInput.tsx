import { useState } from "react";

interface Props {
  addTask: (title: string, priority : "Low" | "Medium" | "High", dueDate: string) => void;
}

function TaskInput({ addTask }: Props) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Low");
  const [dueDate, setDueDate]= useState("");

  const AddButton = () => {
    if (!title.trim() || !dueDate) return;

    addTask(title, priority, dueDate);   
    setTitle(""); 
    setPriority("Low");   
    setDueDate("");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter the task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select 
      value={priority}
      onChange={(e)=>
        setPriority(e.target.value as "Low" | "Medium" | "High")
      }
      >
      <option value="Low">Low</option>
      <option value="Medium">Medium</option>
      <option value="High">High</option>

</select>

<input 
    type="date"
    value={dueDate}
    onChange={(e)=>setDueDate(e.target.value)}
    />
      <button onClick={AddButton}>Add</button>
    </div>
  );
}

export default TaskInput;