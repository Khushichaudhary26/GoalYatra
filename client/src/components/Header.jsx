import { Link } from 'react-router-dom';
import { Search, Bell } from 'lucide-react';

const Header = () => {
    return (
        <header className="h-[88px] bg-[#fbfbfd]/80 backdrop-blur-md border-b border-[#e5e5ea]/50 flex items-center justify-between px-10 sticky top-0 z-30">
            <div className="flex-1 max-w-lg relative group">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#86868b] group-focus-within:text-black transition-colors" />
                <input
                    type="text"
                    placeholder="Search goals or tasks..."
                    className="w-full bg-[#e5e5ea]/60 hover:bg-[#e5e5ea] border border-transparent rounded-full py-2.5 pl-11 pr-5 text-[15px] font-medium text-[#1d1d1f] placeholder:text-[#86868b] focus:bg-white focus:border-[#d1d1d6] focus:ring-4 focus:ring-black/5 transition-all outline-none shadow-sm shadow-black/5"
                />
            </div>

            <div className="flex items-center gap-6">
                <button className="w-10 h-10 flex items-center justify-center text-[#86868b] hover:text-[#1d1d1f] hover:bg-black/5 rounded-full transition-all relative">
                    <Bell size={20} strokeWidth={2} />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#ff3b30] rounded-full border-[1.5px] border-white"></span>
                </button>

                <div className="h-6 w-[1px] bg-[#e5e5ea]"></div>

                <div className="flex items-center gap-3 cursor-pointer hover:bg-black/5 py-1.5 px-2 rounded-full transition-all">
                    <div className="text-right hidden sm:block mr-1">
                        <h4 className="text-[14px] font-semibold text-[#1d1d1f] leading-tight">Alex Rivera</h4>
                        <p className="text-[10px] uppercase tracking-wider font-semibold text-[#86868b]">PRO PLAN</p>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#000000] to-[#434345] border border-white/20 shadow-sm flex items-center justify-center text-white text-xs font-bold ring-2 ring-white overflow-hidden shadow-md">
                        {/* Avatar Pattern/Initials */}
                        AR
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
