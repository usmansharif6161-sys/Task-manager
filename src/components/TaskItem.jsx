// ============================================
// 📋 TaskItem — Ek Single Task Card
// ============================================
// Ye component EK task ko dikhata hai
// Props se "task" object aata hai
// Delete aur Complete buttons hain

import { useTask } from '../context/TaskContext'

function TaskItem({ task }) {
    // 👇 Context se delete aur toggle functions lo
    const { deleteTask, toggleComplete } = useTask()

    // 👇 Priority ke hisaab se color decide karo
    const priorityColor = {
        High: "#ff4444",
        Medium: "#ffaa00",
        Low: "#44bb44"
    }

    return (
        <div className={`task-item ${task.completed ? "completed" : ""}`}>
            {/* Left side — Complete button + Task info */}
            <div className="task-content">
                {/* 👇 Click pe complete/incomplete toggle hoga */}
                <button
                    onClick={() => toggleComplete(task.id)}
                    className="btn-toggle"
                >
                    {task.completed ? "✅" : "⬜"}
                </button>

                <div className="task-info">
                    <h3 className={task.completed ? "task-done" : ""}>
                        {task.title}
                    </h3>
                    {task.description && <p className="task-desc">{task.description}</p>}
                    <div className="task-tags">
                        <span className="tag category-tag">{task.category}</span>
                        <span
                            className="tag priority-tag"
                            style={{ backgroundColor: priorityColor[task.priority] }}
                        >
                            {task.priority}
                        </span>
                        <span className="tag date-tag">📅 {task.createdAt}</span>
                    </div>
                </div>
            </div>

            {/* Right side — Delete button */}
            <button
                onClick={() => deleteTask(task.id)}
                className="btn-delete"
            >
                🗑️
            </button>
        </div>
    )
}

export default TaskItem
