// ============================================
// 📋 TaskList — Tasks Ki List Dikhao
// ============================================
// getFilteredTasks() se filtered tasks lo
// .map() se har task ke liye TaskItem render karo
// Agar list khali hai toh message dikhao

import { useTask } from '../context/TaskContext'
import TaskItem from './TaskItem'

function TaskList() {
    // 👇 getFilteredTasks = search + filter ke baad jo tasks bachein
    const { getFilteredTasks } = useTask()
    const filteredTasks = getFilteredTasks()

    // 👇 Agar koi task nahi mili
    if (filteredTasks.length === 0) {
        return (
            <div className="empty-state">
                <p>📭 Koi task nahi mili!</p>
                <p>Naya task add karo ya filter change karo</p>
            </div>
        )
    }

    return (
        <div className="task-list">
            {filteredTasks.map(task => (
                <TaskItem key={task.id} task={task} />
            ))}
        </div>
    )
}

export default TaskList
