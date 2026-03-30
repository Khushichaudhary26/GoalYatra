import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Target, Calendar, CheckCircle2, Clock, Filter, Trash2, MoreVertical, Plus } from 'lucide-react';
import gsap from 'gsap';
import { getGoals, updateGoal } from '../utils/storage';

const MyGoalsPage = () => {
    const [goals, setGoals] = useState([]);
    const [filter, setFilter] = useState('All');
    const [selectedGoalId, setSelectedGoalId] = useState(null);
    const cardsRefs = useRef([]);
    const headerRef = useRef(null);

    useEffect(() => {
        fetchGoals();
    }, []);

    useEffect(() => {
        if (goals.length > 0) {
            if (!selectedGoalId) setSelectedGoalId(goals[0]._id);
            gsap.fromTo(headerRef.current, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.6 });
            gsap.fromTo(cardsRefs.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
            );
        }
    }, [goals, filter]);

    const fetchGoals = async () => {
        const data = await getGoals();
        setGoals(data || []);
    };

    const handleToggleSubtask = async (goalId, subtaskTitle) => {
        const goal = goals.find(g => g._id === goalId);
        const updatedSubtasks = goal.subtasks.map(s =>
            s.title === subtaskTitle ? { ...s, completed: !s.completed } : s
        );
        const updatedGoal = await updateGoal(goalId, { subtasks: updatedSubtasks });
        setGoals(goals.map(g => g._id === goalId ? updatedGoal : g));
    };

    const handleDeleteGoal = async (id) => {
        // Implement delete logic if needed
        alert('Delete functionality not implemented yet');
    };

    const filteredGoals = goals.filter(g => {
        if (filter === 'All') return true;
        return g.category === filter;
    });

    const selectedGoal = goals.find(g => g._id === selectedGoalId) || (goals.length > 0 ? goals[0] : null);

    return (
        <div className="p-8 md:p-12 space-y-10 max-w-[1400px] mx-auto">
            <div ref={headerRef} className="mb-4">
                <h1 className="text-[32px] font-bold text-[#1d1d1f] tracking-tight mb-2">My Goals</h1>
                <p className="text-[#86868b] text-[15px] font-medium">Track and manage your primary objectives.</p>
            </div>

            {/* Filter Pills */}
            <div className="flex gap-2 mb-10 overflow-x-auto pb-2 scrollbar-hide">
                {['All', 'Work', 'Health', 'Personal', 'Finance'].map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-5 py-2.5 rounded-full text-[14px] font-medium transition-all whitespace-nowrap ${filter === cat
                            ? 'bg-black text-white'
                            : 'bg-[#fbfbfd] text-[#86868b] hover:bg-[#e5e5ea] hover:text-[#1d1d1f]'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Goals Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGoals.map((goal, idx) => (
                    <div
                        key={goal._id}
                        ref={el => cardsRefs.current[idx] = el}
                        onClick={() => setSelectedGoalId(goal._id)}
                        className={`bg-white p-7 md:p-8 rounded-[2rem] border transition-all cursor-pointer ${selectedGoalId === goal._id ? 'border-black shadow-md' : 'border-[#e5e5ea] shadow-sm hover:border-[#86868b]'}`}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <span className={`px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider ${goal.category === 'Work' ? 'bg-[#f5f5f7] text-[#1d1d1f]' :
                                goal.category === 'Health' ? 'bg-[#f5f5f7] text-[#1d1d1f]' :
                                    'bg-[#f5f5f7] text-[#1d1d1f]'
                                }`}>
                                {goal.category}
                            </span>
                            <button className="text-[#86868b] hover:text-[#1d1d1f] transition-colors">
                                <MoreVertical size={20} />
                            </button>
                        </div>

                        <h3 className="text-[20px] font-bold text-[#1d1d1f] tracking-tight mb-3">
                            {goal.title}
                        </h3>
                        <p className="text-[#86868b] text-[14px] mb-8 line-clamp-2 leading-relaxed font-medium">
                            {goal.description || 'No description provided for this objective.'}
                        </p>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-[12px] font-semibold text-[#86868b] uppercase tracking-wider">
                                <span>Progress</span>
                                <span className="text-[#1d1d1f]">{goal.progress || 0}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-[#f5f5f7] rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-black transition-all duration-1000 ease-out"
                                    style={{ width: `${goal.progress || 0}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-[#86868b] text-[13px] font-medium border-t border-[#e5e5ea] pt-6">
                            <Calendar size={14} className="text-[#86868b]" />
                            <span>Deadline: Dec 2024</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Tasks Section for Active Goal */}
            {selectedGoal && (
                <div className="mt-12 bg-white rounded-[2.5rem] border border-[#e5e5ea] shadow-sm overflow-hidden animate-fade-in">
                    <div className="p-8 md:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#e5e5ea]">
                        <div>
                            <h2 className="text-[24px] font-bold text-[#1d1d1f] tracking-tight mb-1">Tasks for {selectedGoal.title}</h2>
                            <p className="text-[#86868b] font-medium text-[15px]">Focus on achieving these milestones.</p>
                        </div>
                        <Link to="/add" className="inline-flex items-center gap-2 bg-[#fbfbfd] border border-[#e5e5ea] text-[#1d1d1f] px-5 py-2.5 rounded-full text-[14px] font-medium hover:bg-white transition-all">
                            <Plus size={16} />
                            <span>Add Step</span>
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-[#fbfbfd] border-b border-[#e5e5ea]">
                                <tr>
                                    <th className="px-8 md:px-10 py-5 text-[11px] font-semibold uppercase tracking-wider text-[#86868b] min-w-[200px]">Milestone Name</th>
                                    <th className="px-8 md:px-10 py-5 text-[11px] font-semibold uppercase tracking-wider text-[#86868b] w-32">Status</th>
                                    <th className="px-8 md:px-10 py-5 text-right text-[11px] font-semibold uppercase tracking-wider text-[#86868b] w-32">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e5e5ea]">
                                {selectedGoal.subtasks?.map((s, idx) => (
                                    <tr key={idx} className="group hover:bg-[#fbfbfd] transition-colors">
                                        <td className="px-8 md:px-10 py-6">
                                            <div className="flex items-center gap-4">
                                                <div
                                                    onClick={() => handleToggleSubtask(selectedGoal._id, s.title)}
                                                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all flex-shrink-0 ${s.completed ? 'bg-[#1d1d1f] border-[#1d1d1f]' : 'border-[#86868b] hover:border-[#1d1d1f]'}`}
                                                >
                                                    {s.completed && <CheckCircle2 size={12} className="text-white" />}
                                                </div>
                                                <span className={`font-medium text-[15px] ${s.completed ? 'text-[#86868b] line-through' : 'text-[#1d1d1f]'}`}>{s.title}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 md:px-10 py-6">
                                            <span className={`px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider ${s.completed ? 'bg-[#1d1d1f] text-white' : 'bg-[#e5e5ea] text-[#1d1d1f]'}`}>
                                                {s.completed ? 'Done' : 'Pending'}
                                            </span>
                                        </td>
                                        <td className="px-8 md:px-10 py-6 text-right">
                                            <button
                                                onClick={() => handleToggleSubtask(selectedGoal._id, s.title)}
                                                className="text-[#86868b] hover:text-[#1d1d1f] hover:underline text-[13px] font-medium transition-colors"
                                            >
                                                Mark {s.completed ? 'Pending' : 'Done'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {(!selectedGoal.subtasks || selectedGoal.subtasks.length === 0) && (
                                    <tr>
                                        <td colSpan="3" className="px-8 py-16 text-center text-[#86868b] font-medium text-[15px]">
                                            No milestones defined for this goal yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyGoalsPage;

