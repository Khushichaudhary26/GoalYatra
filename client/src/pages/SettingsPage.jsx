import React, { useState } from 'react';
import { User, Bell, Shield, Moon, Monitor, Palette } from 'lucide-react';

const SettingsPage = () => {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="p-8 md:p-12 max-w-[1400px] mx-auto min-h-screen">
            <header className="mb-10">
                <h1 className="text-[32px] font-bold text-[#1d1d1f] tracking-tight mb-2">Settings</h1>
                <p className="text-[#86868b] text-[15px] font-medium">Manage your account preferences and configurations.</p>
            </header>

            <div className="flex flex-col lg:flex-row gap-10">
                {/* Sidebar Navigation */}
                <div className="w-full lg:w-64 flex-shrink-0">
                    <nav className="flex flex-col gap-2">
                        {[
                            { id: 'profile', label: 'Profile', icon: User },
                            { id: 'notifications', label: 'Notifications', icon: Bell },
                            { id: 'appearance', label: 'Appearance', icon: Palette },
                            { id: 'security', label: 'Security', icon: Shield },
                        ].map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl text-[14px] font-medium transition-all ${
                                    activeTab === tab.id 
                                    ? 'bg-black text-white' 
                                    : 'text-[#86868b] hover:bg-[#fbfbfd] hover:text-[#1d1d1f]'
                                }`}
                            >
                                <tab.icon size={18} />
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Content Area */}
                <div className="flex-1 bg-white rounded-[2rem] border border-[#e5e5ea] shadow-sm p-8 md:p-12">
                    {activeTab === 'profile' && (
                        <div className="space-y-8 animate-fade-in">
                            <h2 className="text-[20px] font-bold text-[#1d1d1f] tracking-tight border-b border-[#e5e5ea] pb-4">Personal Information</h2>
                            <div className="flex items-center gap-6">
                                <div className="w-20 h-20 rounded-full bg-[#fbfbfd] border-2 border-[#e5e5ea] flex items-center justify-center text-[24px] font-bold text-[#1d1d1f]">
                                    AR
                                </div>
                                <div>
                                    <button className="px-5 py-2.5 bg-[#fbfbfd] border border-[#e5e5ea] rounded-xl text-[13px] font-semibold text-[#1d1d1f] hover:bg-[#1d1d1f] hover:text-white transition-all">
                                        Upload new picture
                                    </button>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[12px] font-semibold text-[#86868b] uppercase tracking-wider ml-1">First Name</label>
                                    <input type="text" defaultValue="Alex" className="w-full bg-[#f5f5f7] border-transparent rounded-xl py-3.5 px-5 text-[14px] font-medium focus:bg-white focus:border-[#d1d1d6] focus:ring-2 focus:ring-black/5 outline-none transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[12px] font-semibold text-[#86868b] uppercase tracking-wider ml-1">Last Name</label>
                                    <input type="text" defaultValue="Rivera" className="w-full bg-[#f5f5f7] border-transparent rounded-xl py-3.5 px-5 text-[14px] font-medium focus:bg-white focus:border-[#d1d1d6] focus:ring-2 focus:ring-black/5 outline-none transition-all" />
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-[12px] font-semibold text-[#86868b] uppercase tracking-wider ml-1">Email Address</label>
                                <input type="email" defaultValue="alex.rivera@example.com" className="w-full bg-[#f5f5f7] border-transparent rounded-xl py-3.5 px-5 text-[14px] font-medium focus:bg-white focus:border-[#d1d1d6] focus:ring-2 focus:ring-black/5 outline-none transition-all" />
                            </div>

                            <div className="pt-6">
                                <button className="px-8 py-3.5 bg-black text-white text-[14px] font-semibold rounded-full shadow-md hover:scale-[1.02] transition-transform">
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'appearance' && (
                        <div className="space-y-8 animate-fade-in">
                            <h2 className="text-[20px] font-bold text-[#1d1d1f] tracking-tight border-b border-[#e5e5ea] pb-4">Theme Preferences</h2>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <button className="p-6 rounded-2xl border-2 border-black flex flex-col items-center gap-3 bg-white">
                                    <Monitor size={24} className="text-[#1d1d1f]" />
                                    <span className="font-semibold text-[14px] text-[#1d1d1f]">System Auto</span>
                                </button>
                                <button className="p-6 rounded-2xl border border-[#e5e5ea] hover:border-[#86868b] flex flex-col items-center gap-3 bg-[#fbfbfd] transition-colors">
                                    <div className="w-6 h-6 rounded-full bg-white border border-[#e5e5ea]"></div>
                                    <span className="font-semibold text-[14px] text-[#86868b]">Light Mode</span>
                                </button>
                                <button className="p-6 rounded-2xl border border-[#e5e5ea] hover:border-[#86868b] flex flex-col items-center gap-3 bg-black transition-colors">
                                    <Moon size={24} className="text-white" />
                                    <span className="font-semibold text-[14px] text-white">Dark Mode</span>
                                </button>
                            </div>
                        </div>
                    )}
                    
                    {(activeTab === 'notifications' || activeTab === 'security') && (
                        <div className="py-20 text-center animate-fade-in">
                            <h3 className="text-[18px] font-bold text-[#1d1d1f] mb-2">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} configuration</h3>
                            <p className="text-[#86868b] text-[15px] font-medium">This section is currently under development.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
