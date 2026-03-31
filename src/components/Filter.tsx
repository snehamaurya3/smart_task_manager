interface Props {
  setFilter: (value: "all" | "completed" | "pending") => void;
}

function Filter({ setFilter }: Props) {
  return (
    <div className="filter-buttons">
      <button onClick={() => setFilter("all")}>All</button>
      <button onClick={() => setFilter("completed")}>Completed</button>
      <button onClick={() => setFilter("pending")}>Pending</button>
    </div>
  );
}

export default Filter;