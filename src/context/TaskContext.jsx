// ============================================
// 📖 TaskContext — Global Task State + localStorage
// ============================================
//
// Ye file poore app ka "brain" hai!
// Tasks ka saara data yahan manage hota hai.
//
// 💡 localStorage kya hai?
// Browser mein ek storage hai jo page refresh ke baad bhi data rakhta hai!
// localStorage.setItem("key", "value")  → save karo
// localStorage.getItem("key")           → load karo
//
// Ye Context + localStorage ka combination hai:
//   Context  → saare components ko data deta hai
//   localStorage → page refresh pe data bachata hai

import { createContext, useContext, useState, useEffect } from 'react'

// Step 1: Context banao
const TaskContext = createContext()

// Step 2: Custom Hook — useTask()
export function useTask() {
    const context = useContext(TaskContext)
    if (!context) {
        throw new Error('useTask must be used within a TaskProvider')
    }
    return context
}

// Step 3: TaskProvider
export function TaskProvider({ children }) {

    // 👇 Tasks ka state — localStorage se load karo (agar hai toh)
    //    Pehli baar khali array [] hoga
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks')
        // 👇 Agar localStorage mein tasks hain toh parse karo, warna []
        return savedTasks ? JSON.parse(savedTasks) : []
    })

    // 👇 Filter states
    const [searchTerm, setSearchTerm] = useState("")
    const [filterCategory, setFilterCategory] = useState("All")
    const [filterPriority, setFilterPriority] = useState("All")
    const [filterStatus, setFilterStatus] = useState("All")

    // ============================================
    // 💾 localStorage mein SAVE karo — jab bhi tasks change ho
    // ============================================
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])  // 👈 tasks change → localStorage update

    // ============================================
    // ➕ ADD TASK
    // ============================================
    const addTask = (task) => {
        const newTask = {
            id: Date.now(),              // unique id (timestamp use karo)
            title: task.title,
            description: task.description,
            category: task.category,     // "Work", "Personal", "Study"
            priority: task.priority,     // "High", "Medium", "Low"
            completed: false,
            createdAt: new Date().toLocaleDateString()
        }
        setTasks([newTask, ...tasks])    // naya task sab se upar
    }

    // ============================================
    // ❌ DELETE TASK
    // ============================================
    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id))
    }

    // ============================================
    // ✅ TOGGLE COMPLETE
    // ============================================
    const toggleComplete = (id) => {
        setTasks(tasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        ))
    }

    // ============================================
    // ✏️ EDIT TASK
    // ============================================
    const editTask = (id, updatedTask) => {
        setTasks(tasks.map(task =>
            task.id === id
                ? { ...task, ...updatedTask }
                : task
        ))
    }

    // ============================================
    // 🔍 FILTERED TASKS — search + filters apply karo
    // ============================================
    const getFilteredTasks = () => {
        return tasks.filter(task => {
            // Search filter
            const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                task.description.toLowerCase().includes(searchTerm.toLowerCase())

            // Category filter
            const matchesCategory = filterCategory === "All" || task.category === filterCategory

            // Priority filter
            const matchesPriority = filterPriority === "All" || task.priority === filterPriority

            // Status filter
            const matchesStatus = filterStatus === "All" ||
                (filterStatus === "Completed" && task.completed) ||
                (filterStatus === "Pending" && !task.completed)

            return matchesSearch && matchesCategory && matchesPriority && matchesStatus
        })
    }

    // ============================================
    // 📊 STATS — task counts
    // ============================================
    const getStats = () => ({
        total: tasks.length,
        completed: tasks.filter(t => t.completed).length,
        pending: tasks.filter(t => !t.completed).length
    })

    return (
        <TaskContext.Provider value={{
            tasks,
            addTask,
            deleteTask,
            toggleComplete,
            editTask,
            getFilteredTasks,
            getStats,
            searchTerm, setSearchTerm,
            filterCategory, setFilterCategory,
            filterPriority, setFilterPriority,
            filterStatus, setFilterStatus
        }}>
            {children}
        </TaskContext.Provider>
    )
}
