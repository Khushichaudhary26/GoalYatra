import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Target, PlusCircle, Settings, CheckSquare, Calendar, Zap } from 'lucide-react';

const Sidebar = () => {
    const location = useLocation();

    const menuItems = [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} strokeWidth={2.5} /> },
        { name: 'Goals', path: '/goals', icon: <Target size={20} strokeWidth={2.5} /> },
        { name: 'Tasks', path: '/tasks', icon: <CheckSquare size={20} strokeWidth={2.5} /> },
        { name: 'Calendar', path: '/calendar', icon: <Calendar size={20} strokeWidth={2.5} /> },
        { name: 'Settings', path: '/settings', icon: <Settings size={20} strokeWidth={2.5} /> },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <aside className="w-72 h-screen bg-[#fbfbfd] border-r border-[#e5e5ea] flex flex-col fixed left-0 top-0 z-40">
            {/* Logo */}
            <div className="p-8 pb-10 flex items-center gap-3">
                <div className="w-9 h-9 bg-black rounded-xl flex items-center justify-center shadow-md">
                    <Zap size={20} className="text-white fill-white" />
                </div>
                <div>
                    <h1 className="text-xl font-bold font-outfit text-[#1d1d1f] tracking-tight leading-none mb-0.5">GoalYatra</h1>
                    <p className="text-[10px] uppercase tracking-[0.15em] font-semibold text-[#86868b]">Productivity</p>
                </div>
            </div>

            {/* Main Menu */}
            <nav className="flex-1 px-4 space-y-1">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center gap-3.5 px-5 py-3 rounded-2xl font-medium transition-all duration-200 ${isActive(item.path)
                            ? 'bg-[#e5e5ea] text-[#1d1d1f] font-semibold'
                            : 'text-[#86868b] hover:bg-black/5 hover:text-[#1d1d1f]'
                            }`}
                    >
                        {item.icon}
                        <span className="text-[15px]">{item.name}</span>
                    </Link>
                ))}
            </nav>

            {/* Bottom New Goal Button */}
            <div className="p-6">
                <Link to="/add" className="w-full flex items-center justify-center gap-2 bg-black text-white py-3.5 rounded-full font-semibold shadow-md hover:bg-[#1d1d1f] hover:scale-[1.02] transition-all transform">
                    <PlusCircle size={18} strokeWidth={2.5} />
                    <span className="text-[15px]">New Goal</span>
                </Link>
            </div>
        </aside>
    );

};

export default Sidebar;
