import { useState } from "react";

function TaskForm({ onAddTask }) {
    const [taskText, setTaskText] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        const trimmedText = taskText.trim();

        if(!trimmedText) {
            return;
        }

        onAddTask({
            id: crypto.randomUUID(),
            title: trimmedText,
            completed: false,
        });

        setTaskText("");
    }

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <input
                type="text"
                value={taskText}
                onChange={(event) => setTaskText(event.target.value)}
                placeholder="Enter a new task"    
            />

            <button type="submit">Add Task</button>
        </form>
    );
}

export default TaskForm;