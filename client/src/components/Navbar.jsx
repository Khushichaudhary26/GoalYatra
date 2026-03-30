import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, Target, Zap } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    const navLinks = [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} strokeWidth={2.5} /> },
        { name: 'My Goals', path: '/goals', icon: <Target size={18} strokeWidth={2.5} /> },
        { name: 'Add Goal', path: '/add', icon: <PlusCircle size={18} strokeWidth={2.5} /> },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fbfbfd]/80 backdrop-blur-md border-b border-[#e5e5ea]/50 h-16 flex items-center px-6 md:px-12 justify-between">
            <Link to="/" className="flex items-center gap-2 group">
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center shadow-sm">
                    <Zap size={16} className="text-white fill-white" />
                </div>
                <span className="text-[17px] font-bold text-[#1d1d1f] tracking-tight">
                    GoalYatra
                </span>
            </Link>

            <div className="flex items-center gap-8">
                {navLinks.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className={`flex items-center gap-2 text-[14px] font-medium transition-colors hover:text-black ${location.pathname === link.path ? 'text-black font-semibold' : 'text-[#86868b]'
                            }`}
                    >
                        {link.icon}
                        <span className="hidden md:inline">{link.name}</span>
                    </Link>
                ))}
            </div>
        </nav>
    );
};

export default Navbar;
