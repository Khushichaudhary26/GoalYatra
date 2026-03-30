import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, CheckCircle2 } from 'lucide-react';

const CalendarPage = () => {
    const [currentDate, setCurrentDate] = useState(new Date());

    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"];

    const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

    // Mock events
    const hasEvent = (day) => [5, 12, 18, 24].includes(day);

    return (
        <div className="p-8 md:p-12 space-y-10 max-w-[1400px] mx-auto min-h-screen">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4">
                <div>
                    <h1 className="text-[32px] font-bold text-[#1d1d1f] tracking-tight mb-2">Calendar</h1>
                    <p className="text-[#86868b] text-[15px] font-medium">Keep track of your deadlines and schedule.</p>
                </div>
                <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-[#e5e5ea] shadow-sm">
                    <button onClick={prevMonth} className="p-2 hover:bg-[#fbfbfd] rounded-xl transition-colors text-[#86868b] hover:text-[#1d1d1f]">
                        <ChevronLeft size={20} />
                    </button>
                    <span className="w-36 text-center font-bold text-[#1d1d1f] text-[15px]">
                        {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                    </span>
                    <button onClick={nextMonth} className="p-2 hover:bg-[#fbfbfd] rounded-xl transition-colors text-[#86868b] hover:text-[#1d1d1f]">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </header>

            <div className="bg-white rounded-[2rem] border border-[#e5e5ea] shadow-sm overflow-hidden p-8">
                <div className="grid grid-cols-7 gap-px mb-4">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="text-center text-[12px] font-semibold uppercase tracking-wider text-[#86868b] py-2">
                            {day}
                        </div>
                    ))}
                </div>
                
                <div className="grid grid-cols-7 gap-4">
                    {Array.from({ length: firstDayOfMonth }).map((_, index) => (
                        <div key={`empty-${index}`} className="h-32 rounded-2xl bg-transparent"></div>
                    ))}
                    {Array.from({ length: daysInMonth }).map((_, index) => {
                        const day = index + 1;
                        const isToday = day === new Date().getDate() && currentDate.getMonth() === new Date().getMonth() && currentDate.getFullYear() === new Date().getFullYear();
                        
                        return (
                            <div key={day} className={`h-32 rounded-2xl border ${isToday ? 'border-black bg-[#fbfbfd]' : 'border-[#e5e5ea] hover:border-[#86868b]'} p-3 flex flex-col transition-all cursor-pointer`}>
                                <div className={`w-8 h-8 flex items-center justify-center rounded-full text-[14px] font-semibold ${isToday ? 'bg-black text-white' : 'text-[#1d1d1f]'}`}>
                                    {day}
                                </div>
                                {hasEvent(day) && (
                                    <div className="mt-auto">
                                        <div className="bg-[#f5f5f7] px-2 py-1.5 rounded-lg border border-[#e5e5ea] flex items-center gap-1.5">
                                            <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                            <span className="text-[10px] font-semibold text-[#1d1d1f] truncate">Deadline</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
            
            <div className="bg-white rounded-[2rem] border border-[#e5e5ea] shadow-sm p-8 flex items-start gap-6">
                <div className="w-12 h-12 rounded-xl bg-[#f5f5f7] flex items-center justify-center flex-shrink-0">
                    <CalendarIcon size={24} className="text-[#1d1d1f]" />
                </div>
                <div>
                    <h3 className="text-[18px] font-bold text-[#1d1d1f] tracking-tight mb-2">Upcoming Events</h3>
                    <p className="text-[#86868b] text-[14px] font-medium leading-relaxed">
                        You have {hasEvent(new Date().getDate() + 1) ? '1' : 'no'} upcoming tasks due in the next 24 hours. Keep up the momentum!
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CalendarPage;
