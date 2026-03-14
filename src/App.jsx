// ============================================
// 📱 App.jsx — Sab Components Jodo
// ============================================
// Yahan saare components import karke arrange karo
// Flow: Stats → Form → Filter → List

import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import TaskFilter from './components/TaskFilter'
import TaskStats from './components/TaskStats'
import './App.css'

function App() {
    return (
        <div className="app">
            {/* Header */}
            <header className="app-header">
                <h1>📝 Task Manager</h1>
                <p>Apne tasks manage karo — organized raho!</p>
            </header>

            {/* Stats — Total, Completed, Pending counts */}
            <TaskStats />

            {/* Form — Naya task add karo */}
            <TaskForm />

            {/* Filter — Search + Category + Priority + Status */}
            <TaskFilter />

            {/* List — Tasks ki list */}
            <TaskList />
        </div>
    )
}

export default App
