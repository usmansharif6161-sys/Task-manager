// ============================================
// 🔍 TaskFilter — Search + Filter Bar
// ============================================
// Search input + 3 dropdowns (category, priority, status)
// Jab user kuch select kare → context mein filter state update ho
// → getFilteredTasks() automatically filtered results dega

import { useTask } from '../context/TaskContext'

function TaskFilter() {
    const {
        searchTerm, setSearchTerm,
        filterCategory, setFilterCategory,
        filterPriority, setFilterPriority,
        filterStatus, setFilterStatus
    } = useTask()

    return (
        <div className="task-filter">
            {/* Search Input */}
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="🔍 Search tasks..."
                className="filter-search"
            />

            {/* Category Filter */}
            <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="filter-select"
            >
                <option value="All">📁 All Categories</option>
                <option value="Personal">🏠 Personal</option>
                <option value="Work">💼 Work</option>
                <option value="Study">📚 Study</option>
            </select>

            {/* Priority Filter */}
            <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="filter-select"
            >
                <option value="All">📊 All Priorities</option>
                <option value="High">🔴 High</option>
                <option value="Medium">🟡 Medium</option>
                <option value="Low">🟢 Low</option>
            </select>

            {/* Status Filter */}
            <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="filter-select"
            >
                <option value="All">📋 All Tasks</option>
                <option value="Completed">✅ Completed</option>
                <option value="Pending">⏳ Pending</option>
            </select>
        </div>
    )
}

export default TaskFilter
