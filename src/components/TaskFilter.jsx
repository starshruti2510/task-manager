const FILTER_OPTIONS = ["All", "Active", "Completed"];

function TaskFilter({ filter, setFilter }) {
  return (
    <div className="filters">
      {FILTER_OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          className={filter === option ? "active" : ""}
          onClick={() => setFilter(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default TaskFilter;