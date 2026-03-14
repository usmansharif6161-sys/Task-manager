// ============================================
// 📊 TaskStats — Task Counts Dikhao
// ============================================
// getStats() se total, completed, pending count lo
// 3 cards mein dikhao

import { useTask } from '../context/TaskContext'

function TaskStats() {
    const { getStats } = useTask()
    const stats = getStats()

    return (
        <div className="task-stats">
            <div className="stat-card total">
                <h3>{stats.total}</h3>
                <p>📋 Total</p>
            </div>
            <div className="stat-card completed">
                <h3>{stats.completed}</h3>
                <p>✅ Completed</p>
            </div>
            <div className="stat-card pending">
                <h3>{stats.pending}</h3>
                <p>⏳ Pending</p>
            </div>
        </div>
    )
}

export default TaskStats
