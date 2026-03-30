import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Save, CheckCircle2, ListTodo, Target, Calendar } from 'lucide-react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { createGoal } from '../utils/storage';

const AddGoalPage = () => {
    const navigate = useNavigate();
    const formRef = useRef(null);
    const subtaskListRef = useRef(null);

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Personal');
    const [subtasks, setSubtasks] = useState([]);
    const [newSubtask, setNewSubtask] = useState('');

    useEffect(() => {
        gsap.fromTo(formRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
        );
    }, []);

    const addSubtask = () => {
        if (!newSubtask.trim()) return;
        const task = { id: Date.now(), title: newSubtask, completed: false };
        setSubtasks([...subtasks, task]);
        setNewSubtask('');
    };

    const removeSubtask = (id) => {
        setSubtasks(subtasks.filter(s => s.id !== id));
    };

    const handleSave = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        const goalData = {
            title,
            description,
            category,
            subtasks: subtasks.map(s => ({ title: s.title, completed: s.completed })),
            progress: 0,
            createdAt: new Date()
        };

        await createGoal(goalData);

        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#1d1d1f', '#86868b', '#e5e5ea']
        });

        setTimeout(() => navigate('/goals'), 1000);
    };

    return (
        <div className="p-8 md:p-12 max-w-4xl mx-auto">
            <div className="mb-10">
                <h1 className="text-[32px] font-bold text-[#1d1d1f] tracking-tight mb-2">Create New Goal</h1>
                <p className="text-[#86868b] text-[15px] font-medium">Define your vision and break it down into actionable steps.</p>
            </div>

            <div ref={formRef} className="bg-white rounded-[2.5rem] border border-[#e5e5ea] shadow-sm p-10">
                <form onSubmit={handleSave} className="space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-8">
                            <div>
                                <label className="block text-[12px] font-semibold text-[#86868b] uppercase tracking-wider mb-3 ml-1">Goal Title</label>
                                <div className="relative">
                                    <Target className="absolute left-4 top-1/2 -translate-y-1/2 text-[#86868b]" size={20} />
                                    <input
                                        type="text"
                                        required
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        placeholder="e.g. Launch new project"
                                        className="w-full bg-[#fbfbfd] border border-[#e5e5ea] rounded-2xl py-3.5 pl-12 pr-6 text-[15px] font-medium text-[#1d1d1f] focus:border-[#1d1d1f] focus:ring-1 focus:ring-[#1d1d1f] transition-all outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[12px] font-semibold text-[#86868b] uppercase tracking-wider mb-3 ml-1">Category</label>
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full bg-[#fbfbfd] border border-[#e5e5ea] rounded-2xl py-3.5 px-6 text-[15px] font-medium text-[#1d1d1f] focus:border-[#1d1d1f] focus:ring-1 focus:ring-[#1d1d1f] transition-all outline-none appearance-none"
                                >
                                    <option>Personal</option>
                                    <option>Work</option>
                                    <option>Health</option>
                                    <option>Finance</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-[12px] font-semibold text-[#86868b] uppercase tracking-wider mb-3 ml-1">Deadline</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[#86868b]" size={20} />
                                    <input
                                        type="date"
                                        className="w-full bg-[#fbfbfd] border border-[#e5e5ea] rounded-2xl py-3.5 pl-12 pr-6 text-[15px] font-medium text-[#1d1d1f] focus:border-[#1d1d1f] focus:ring-1 focus:ring-[#1d1d1f] transition-all outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <div>
                                <label className="block text-[12px] font-semibold text-[#86868b] uppercase tracking-wider mb-3 ml-1">Description</label>
                                <textarea
                                    rows="10"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Briefly describe your vision for this goal..."
                                    className="w-full bg-[#fbfbfd] border border-[#e5e5ea] rounded-2xl py-4 px-6 text-[15px] font-medium text-[#1d1d1f] focus:border-[#1d1d1f] focus:ring-1 focus:ring-[#1d1d1f] transition-all outline-none resize-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-[#e5e5ea]">
                        <label className="block text-[12px] font-semibold text-[#86868b] uppercase tracking-wider mb-6 ml-1 flex items-center gap-2">
                            <ListTodo size={14} /> Milestones
                        </label>

                        <div className="flex flex-col sm:flex-row gap-3 mb-8">
                            <input
                                type="text"
                                value={newSubtask}
                                onChange={(e) => setNewSubtask(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSubtask())}
                                placeholder="Add a specific task or milestone..."
                                className="flex-1 bg-[#fbfbfd] border border-[#e5e5ea] rounded-2xl py-3.5 px-6 text-[15px] font-medium text-[#1d1d1f] focus:border-[#1d1d1f] focus:ring-1 focus:ring-[#1d1d1f] transition-all outline-none"
                            />
                            <button
                                type="button"
                                onClick={addSubtask}
                                className="px-6 py-3.5 sm:py-0 bg-black text-white rounded-2xl font-semibold text-[14px] hover:bg-[#1d1d1f] transition-all"
                            >
                                Add Step
                            </button>
                        </div>

                        <div ref={subtaskListRef} className="space-y-3">
                            {subtasks.map((s) => (
                                <div key={s.id} className="flex items-center justify-between p-4 bg-[#fbfbfd] rounded-2xl group border border-[#e5e5ea] hover:border-[#86868b] transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-5 h-5 rounded-full border-2 border-[#86868b]"></div>
                                        <span className="font-medium text-[#1d1d1f] text-[15px]">{s.title}</span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeSubtask(s.id)}
                                        className="p-2 text-[#86868b] hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            ))}
                            {subtasks.length === 0 && (
                                <div className="text-center py-10 border border-dashed border-[#e5e5ea] rounded-2xl bg-[#fbfbfd]">
                                    <p className="text-[#86868b] text-[14px] font-medium">No milestones added yet. Start by adding one above.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-4 pt-10 border-t border-[#e5e5ea]">
                        <button
                            type="button"
                            onClick={() => navigate('/goals')}
                            className="px-8 py-3.5 text-[15px] font-semibold text-[#1d1d1f] bg-transparent hover:bg-[#fbfbfd] rounded-full transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-black text-white font-semibold text-[15px] px-10 py-3.5 rounded-full shadow-md hover:bg-[#1d1d1f] hover:scale-[1.02] transition-all"
                        >
                            Create Goal
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddGoalPage;

