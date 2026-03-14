// ============================================
// 📝 TaskForm — Naya Task Add Karne Ka Form
// ============================================
// Ye component Contact form jaisa hi hai!
// 4 inputs hain: title, description, category, priority
// Submit pe addTask() call hota hai (Context se)

import { useState } from 'react'
import { useTask } from '../context/TaskContext'

function TaskForm() {
    // 👇 useTask() se addTask function lo
    const { addTask } = useTask()

    // 👇 Form ka state — har input ki value yahan hai
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "Personal",
        priority: "Medium"
    })

    // 👇 handleChange — koi bhi input change ho toh state update karo
    // e.target.name = input ka name ("title", "description", etc.)
    // e.target.value = jo user ne likha
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    // 👇 handleSubmit — form submit hone pe
    const handleSubmit = (e) => {
        e.preventDefault()

        // Validation — title khali nahi hona chahiye
        if (!formData.title.trim()) {
            alert("Task title zaroori hai!")
            return
        }

        // addTask call karo (TaskContext mein defined hai)
        addTask(formData)

        // Form reset karo
        setFormData({
            title: "",
            description: "",
            category: "Personal",
            priority: "Medium"
        })
    }

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <h2>➕ Add New Task</h2>

            <div className="form-row">
                {/* Title Input */}
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Task title..."
                    className="form-input"
                />

                {/* Category Dropdown */}
                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="form-select"
                >
                    <option value="Personal">🏠 Personal</option>
                    <option value="Work">💼 Work</option>
                    <option value="Study">📚 Study</option>
                </select>

                {/* Priority Dropdown */}
                <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="form-select"
                >
                    <option value="High">🔴 High</option>
                    <option value="Medium">🟡 Medium</option>
                    <option value="Low">🟢 Low</option>
                </select>
            </div>

            {/* Description */}
            <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Task description (optional)..."
                className="form-textarea"
                rows="2"
            />

            <button type="submit" className="btn-add">
                ➕ Add Task
            </button>
        </form>
    )
}

export default TaskForm
