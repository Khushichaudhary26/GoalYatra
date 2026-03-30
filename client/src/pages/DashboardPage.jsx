import React, { useEffect, useRef, useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Filler } from 'chart.js';
import { Doughnut, Line, Bar } from 'react-chartjs-2';
import gsap from 'gsap';
import { Flag, CheckCircle2, Calendar, Target, TrendingUp, BarChart2 } from 'lucide-react';
import { getGoals } from '../utils/storage';

ChartJS.register(
    ArcElement, Tooltip, Legend,
    CategoryScale, LinearScale, PointElement,
    LineElement, BarElement, Title, Filler
);

const DashboardPage = () => {
    const [goals, setGoals] = useState([]);
    const statsRefs = useRef([]);
    const chartsRefs = useRef([]);

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        if (goals.length > 0) {
            gsap.fromTo(statsRefs.current,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
            );
            gsap.fromTo(chartsRefs.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power3.out', delay: 0.2 }
            );
        }
    }, [goals]);

    const fetchData = async () => {
        const data = await getGoals();
        setGoals(data || []);
    };

    // Calculate Stats
    const totalGoals = goals.length;
    const completedTasks = goals.reduce((acc, g) => acc + ((g.subtasks || []).filter(s => s.completed).length || 0), 0);
    const totalTasks = goals.reduce((acc, g) => acc + ((g.subtasks || []).length || 0), 0);
    const inProgressTasks = totalTasks - completedTasks;
    const taskProgress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

    // Chart Data Theme
    const colorAccent = '#000000';
    const colorLight = '#e5e5ea';
    const colorSecondary = '#86868b';

    const doughnutData = {
        labels: ['Completed', 'Pending'],
        datasets: [{
            data: [completedTasks, inProgressTasks || (totalGoals === 0 ? 1 : 0)],
            backgroundColor: [colorAccent, colorLight],
            hoverOffset: 0,
            borderWidth: 0,
            cutout: '82%',
        }],
    };

    const lineData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Goals Created',
            data: [2, 3, 1, 5, 2, totalGoals],
            fill: true,
            backgroundColor: (context) => {
                const ctx = context.chart.ctx;
                const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                gradient.addColorStop(0, 'rgba(0, 0, 0, 0.08)');
                gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
                return gradient;
            },
            borderColor: colorAccent,
            tension: 0.4,
            borderWidth: 2.5,
            pointRadius: 0,
            pointHitRadius: 20,
        }],
    };

    const barData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Tasks Added',
                data: [5, 9, 8, 1, 6, 5, totalTasks],
                backgroundColor: colorAccent,
                borderRadius: 4,
                barThickness: 10,
            },
            {
                label: 'Tasks Completed',
                data: [3, 4, 4, 0, 8, 2, completedTasks],
                backgroundColor: colorLight,
                borderRadius: 4,
                barThickness: 10,
            }
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(29, 29, 31, 0.9)',
                titleColor: '#fff',
                bodyColor: '#e5e5ea',
                borderColor: 'rgba(255,255,255,0.1)',
                borderWidth: 1,
                padding: 12,
                boxPadding: 6,
                usePointStyle: true,
                cornerRadius: 12,
            }
        },
        scales: {
            x: { grid: { display: false }, ticks: { color: colorSecondary, font: { size: 12, family: 'Inter' } }, border: { display: false } },
            y: { display: false, border: { display: false } }
        },
        interaction: {
            mode: 'index',
            intersect: false,
        },
    };

    return (
        <div className="p-8 md:p-12 space-y-10 max-w-[1400px] mx-auto">
            <div className="mb-2">
                <h1 className="text-[32px] font-bold text-[#1d1d1f] tracking-tight mb-2">Welcome back, Alex</h1>
                <p className="text-[#86868b] text-[15px] font-medium">Here's a summary of your progress today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div ref={el => statsRefs.current[0] = el} className="bg-white p-7 rounded-3xl border border-[#e5e5ea]/80 shadow-sm relative overflow-hidden group">
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-10 h-10 bg-[#f5f5f7] rounded-[14px] flex items-center justify-center text-[#1d1d1f]">
                            <Flag size={20} strokeWidth={2.5} />
                        </div>
                        <span className="text-[#1d1d1f] text-[11px] font-semibold bg-[#f5f5f7] px-3 py-1.5 rounded-full">+2 this week</span>
                    </div>
                    <p className="text-[#86868b] font-medium text-[13px] mb-1">Total Active Goals</p>
                    <h2 className="text-[40px] font-bold text-[#1d1d1f] tracking-tight leading-none">{totalGoals}</h2>
                </div>

                <div ref={el => statsRefs.current[1] = el} className="bg-white p-7 rounded-3xl border border-[#e5e5ea]/80 shadow-sm relative overflow-hidden">
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-10 h-10 bg-[#f5f5f7] rounded-[14px] flex items-center justify-center text-[#1d1d1f]">
                            <CheckCircle2 size={20} strokeWidth={2.5} />
                        </div>
                        <span className="text-[#86868b] text-[11px] font-semibold bg-[#f5f5f7] px-3 py-1.5 rounded-full">{Math.round(taskProgress)}% Complete</span>
                    </div>
                    <p className="text-[#86868b] font-medium text-[13px] mb-1">Tasks Completed</p>
                    <div className="flex items-baseline gap-2 mb-4">
                        <h2 className="text-[40px] font-bold text-[#1d1d1f] tracking-tight leading-none">{completedTasks}<span className="text-[20px] text-[#86868b] font-medium ml-1">/ {totalTasks}</span></h2>
                    </div>
                    <div className="w-full h-1.5 bg-[#f5f5f7] rounded-full overflow-hidden">
                        <div className="h-full bg-black transition-all duration-1000 ease-out" style={{ width: `${taskProgress}%` }}></div>
                    </div>
                </div>

                <div ref={el => statsRefs.current[2] = el} className="bg-white p-7 rounded-3xl border border-[#e5e5ea]/80 shadow-sm relative overflow-hidden">
                    <div className="flex justify-between items-start mb-6">
                        <div className="w-10 h-10 bg-red-50 rounded-[14px] flex items-center justify-center text-red-500">
                            <Calendar size={20} strokeWidth={2.5} />
                        </div>
                        <span className="text-red-500 text-[11px] font-semibold bg-red-50 px-3 py-1.5 rounded-full">Urgent</span>
                    </div>
                    <p className="text-[#86868b] font-medium text-[13px] mb-1">Upcoming Deadlines</p>
                    <h2 className="text-[40px] font-bold text-[#1d1d1f] tracking-tight leading-none">4</h2>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div ref={el => chartsRefs.current[0] = el} className="bg-white p-8 rounded-[2rem] border border-[#e5e5ea]/80 shadow-sm">
                    <div className="flex items-center gap-3 mb-8">
                        <Target size={18} className="text-[#1d1d1f]" strokeWidth={2.5} />
                        <h3 className="text-[17px] font-semibold text-[#1d1d1f] tracking-tight">Task Distribution</h3>
                    </div>
                    <div className="h-[220px] relative">
                        <Doughnut data={doughnutData} options={{ ...chartOptions, cutout: '82%' }} />
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-[36px] font-bold text-[#1d1d1f] tracking-tight leading-none">{totalTasks}</span>
                            <span className="text-[12px] font-medium text-[#86868b] mt-1">Tasks</span>
                        </div>
                    </div>
                    <div className="flex justify-center gap-8 mt-8">
                        <div className="flex items-center gap-2.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-black"></div>
                            <span className="text-[13px] font-medium text-[#1d1d1f]">Completed <span className="text-[#86868b] ml-1">({completedTasks})</span></span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#e5e5ea]"></div>
                            <span className="text-[13px] font-medium text-[#1d1d1f]">Pending <span className="text-[#86868b] ml-1">({inProgressTasks})</span></span>
                        </div>
                    </div>
                </div>

                <div ref={el => chartsRefs.current[1] = el} className="bg-white p-8 rounded-[2rem] border border-[#e5e5ea]/80 shadow-sm">
                    <div className="flex items-center gap-3 mb-8">
                        <TrendingUp size={18} className="text-[#1d1d1f]" strokeWidth={2.5} />
                        <h3 className="text-[17px] font-semibold text-[#1d1d1f] tracking-tight">Monthly Trend</h3>
                    </div>
                    <div className="h-[240px]">
                        <Line data={lineData} options={chartOptions} />
                    </div>
                </div>

                <div ref={el => chartsRefs.current[2] = el} className="bg-white p-8 rounded-[2rem] border border-[#e5e5ea]/80 shadow-sm lg:col-span-2">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <BarChart2 size={18} className="text-[#1d1d1f]" strokeWidth={2.5} />
                            <h3 className="text-[17px] font-semibold text-[#1d1d1f] tracking-tight">Weekly Activity</h3>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-black"></div>
                                <span className="text-[13px] font-medium text-[#86868b]">This Week</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-[#e5e5ea]"></div>
                                <span className="text-[13px] font-medium text-[#86868b]">Last Week</span>
                            </div>
                        </div>
                    </div>
                    <div className="h-[260px]">
                        <Bar data={barData} options={chartOptions} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;

