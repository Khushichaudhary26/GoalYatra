import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, MoreHorizontal, Calendar, ChevronDown, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { getGoals, updateGoal } from '../utils/storage';

const TasksPage = () => {
    const [goals, setGoals] = useState([]);
    const [filter, setFilter] = useState('All');
    const [sortBy, setSortBy] = useState(null); // 'deadline' | 'priority' | null

    useEffect(() => {
        const fetchData = async () => {
            const data = await getGoals();
            setGoals(data || []);
        };
        fetchData();
        gsap.from(".task-row", { opacity: 0, y: 10, duration: 0.5, stagger: 0.05, ease: "power2.out" });
    }, []);

    const handleToggleTask = async (goalId, subtaskTitle) => {
        const goal = goals.find(g => g._id === goalId);
        if (!goal) return;
        const updatedSubtasks = goal.subtasks.map(s =>
            s.title === subtaskTitle ? { ...s, completed: !s.completed } : s
        );
        const updatedGoal = await updateGoal(goalId, { subtasks: updatedSubtasks });
        setGoals(goals.map(g => g._id === goalId ? updatedGoal : g));
    };

    // Flatten all subtasks from all goals
    const allTasks = goals.flatMap(goal =>
        (goal.subtasks || []).map(task => ({
            ...task,
            goalId: goal._id,
            goalName: goal.title,
            priority: ['High', 'Medium', 'Low'][Math.floor(Math.random() * 3)],
            deadline: 'Oct 12, 2023',
            deadlineDate: new Date('2023-10-12')
        }))
    );

    const filteredTasks = allTasks.filter(task => {
        if (filter === 'All') return true;
        if (filter === 'To Do') return !task.completed;
        if (filter === 'In Progress') return !task.completed;
        if (filter === 'Completed') return task.completed;
        return true;
    }).sort((a, b) => {
        if (sortBy === 'priority') {
            const priorityValues = { 'High': 3, 'Medium': 2, 'Low': 1 };
            return priorityValues[b.priority] - priorityValues[a.priority];
        }
        if (sortBy === 'deadline') {
            return a.deadlineDate - b.deadlineDate;
        }
        return 0; // default order
    });

    return (
        <div className="p-8 md:p-12 space-y-10 max-w-[1400px] mx-auto">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4">
                <div>
                    <h1 className="text-[32px] font-bold text-[#1d1d1f] tracking-tight mb-2">Active Tasks</h1>
                    <p className="text-[#86868b] text-[15px] font-medium">Manage and track your daily priorities.</p>
                </div>
                <Link to="/add" className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-[14px] font-medium hover:bg-[#1d1d1f] transition-all hover:scale-[1.02]">
                    <PlusCircle size={18} />
                    <span>New Task</span>
                </Link>
            </header>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-3 rounded-3xl border border-[#e5e5ea] shadow-sm">
                <div className="flex flex-wrap gap-1">
                    {['All', 'To Do', 'In Progress', 'Completed'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setFilter(tab)}
                            className={`px-5 py-2 rounded-full text-[14px] font-medium transition-colors ${filter === tab
                                ? 'bg-black text-white'
                                : 'text-[#86868b] hover:bg-[#fbfbfd]'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-3 px-3 md:border-l border-[#e5e5ea] pt-4 md:pt-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">Sort By:</span>
                    <button onClick={() => setSortBy(sortBy === 'deadline' ? null : 'deadline')} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-medium border transition-colors ${sortBy === 'deadline' ? 'bg-[#1d1d1f] text-white border-[#1d1d1f]' : 'bg-[#fbfbfd] text-[#1d1d1f] border-[#e5e5ea] hover:bg-white'}`}>
                        Deadline <ChevronDown size={14} className={sortBy === 'deadline' ? 'text-white' : 'text-[#86868b]'} />
                    </button>
                    <button onClick={() => setSortBy(sortBy === 'priority' ? null : 'priority')} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-medium border transition-colors ${sortBy === 'priority' ? 'bg-[#1d1d1f] text-white border-[#1d1d1f]' : 'bg-[#fbfbfd] text-[#1d1d1f] border-[#e5e5ea] hover:bg-white'}`}>
                        Priority <ChevronDown size={14} className={sortBy === 'priority' ? 'text-white' : 'text-[#86868b]'} />
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-3xl border border-[#e5e5ea] shadow-sm overflow-hidden overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                        <tr className="border-b border-[#e5e5ea] bg-[#fbfbfd]">
                            <th className="px-8 py-5 text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">Task Name</th>
                            <th className="px-8 py-5 text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">Goal</th>
                            <th className="px-8 py-5 text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">Priority</th>
                            <th className="px-8 py-5 text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">Deadline</th>
                            <th className="px-8 py-5 text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">Status</th>
                            <th className="px-8 py-5 text-right text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e5e5ea]">
                        {filteredTasks.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-8 py-10 text-center text-[#86868b] text-[14px]">No tasks found.</td>
                            </tr>
                        ) : filteredTasks.map((task, idx) => (
                            <tr key={idx} className="task-row group hover:bg-[#fbfbfd] transition-colors">
                                <td className="px-8 py-5">
                                    <div className="flex items-center gap-4">
                                        <div 
                                            onClick={() => handleToggleTask(task.goalId, task.title)}
                                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${task.completed ? 'bg-[#1d1d1f] border-[#1d1d1f]' : 'border-[#86868b] hover:border-[#1d1d1f]'}`}
                                        >
                                            {task.completed && <CheckCircle2 size={12} className="text-white" />}
                                        </div>
                                        <span className={`font-medium text-[15px] ${task.completed ? 'line-through text-[#86868b]' : 'text-[#1d1d1f]'}`}>
                                            {task.title}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-8 py-5">
                                    <span className="text-[14px] text-[#86868b] font-medium">
                                        {task.goalName}
                                    </span>
                                </td>
                                <td className="px-8 py-5">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full ${task.priority === 'High' ? 'bg-red-500' : task.priority === 'Medium' ? 'bg-orange-500' : 'bg-gray-400'}`}></div>
                                        <span className="text-[14px] font-medium text-[#1d1d1f]">{task.priority}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-5 text-[14px] text-[#86868b] font-medium">
                                    <div className="flex items-center gap-2">
                                        <Calendar size={14} className="text-[#86868b]" />
                                        {task.deadline}
                                    </div>
                                </td>
                                <td className="px-8 py-5">
                                    <span className={`px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider ${task.completed
                                            ? 'bg-[#1d1d1f] text-white'
                                            : 'bg-[#f5f5f7] text-[#1d1d1f]'
                                        }`}>
                                        {task.completed ? 'Done' : 'Pending'}
                                    </span>
                                </td>
                                <td className="px-8 py-5 text-right">
                                    <button className="text-[#86868b] hover:text-[#1d1d1f] transition-colors">
                                        <MoreHorizontal size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="px-8 py-5 bg-[#fbfbfd] flex items-center justify-between border-t border-[#e5e5ea]">
                    <p className="text-[12px] font-medium text-[#86868b]">Showing {filteredTasks.length} tasks</p>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 bg-white border border-[#e5e5ea] rounded-lg text-[13px] font-medium text-[#1d1d1f] hover:bg-[#fbfbfd] transition-colors">Prev</button>
                        <button className="px-4 py-2 bg-white border border-[#e5e5ea] rounded-lg text-[13px] font-medium text-[#1d1d1f] hover:bg-[#fbfbfd] transition-colors">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TasksPage;
