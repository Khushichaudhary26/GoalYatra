import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Target, Zap, BarChart3, Clock, CheckCircle2 } from 'lucide-react';
import { animateHero, scrollReveal } from '../utils/animations';

const LandingPage = () => {
    const headlineRef = useRef(null);
    const ctaRefs = useRef([]);
    const sectionRefs = useRef([]);

    useEffect(() => {
        animateHero(headlineRef.current, ctaRefs.current);
        scrollReveal(sectionRefs.current);
    }, []);

    return (
        <div className="bg-[#fbfbfd] min-h-screen">
            {/* Header / Navbar */}
            <nav className="flex items-center justify-between px-6 md:px-12 py-5 bg-[#fbfbfd]/80 backdrop-blur-md sticky top-0 z-50 border-b border-[#e5e5ea]/50">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                        <Zap size={16} className="text-white fill-white" />
                    </div>
                    <span className="text-[18px] font-bold text-[#1d1d1f] tracking-tight">GoalYatra</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#86868b]">
                    <Link to="/dashboard" className="hover:text-[#1d1d1f] transition-colors">Dashboard</Link>
                    <Link to="/goals" className="hover:text-[#1d1d1f] transition-colors">My Goals</Link>
                    <Link to="/add" className="hover:text-[#1d1d1f] transition-colors">Add Goal</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link to="/login" className="px-5 py-2 text-[14px] font-medium text-[#1d1d1f] hover:bg-[#e5e5ea]/50 rounded-full transition-colors">Sign In</Link>
                    <Link to="/register" className="px-5 py-2 bg-black text-white text-[14px] font-medium rounded-full shadow-md hover:bg-[#1d1d1f] hover:scale-[1.02] transition-all">Get Started</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative pt-24 pb-24 overflow-hidden bg-white rounded-b-[3rem] border-b border-[#e5e5ea] shadow-sm">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h1 ref={headlineRef} className="text-6xl md:text-[5.5rem] font-bold text-[#1d1d1f] mb-8 leading-[1.05] tracking-tight">
                        Achieve More. <br />
                        <span className="text-[#86868b]">Effortlessly.</span>
                    </h1>

                    <p className="text-[20px] text-[#86868b] max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
                        GoalYatra is the minimalist productivity suite for professionals.
                        Plan beautifully, track accurately, and reach your peaks.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20 relative z-10">
                        <Link
                            to="/register"
                            ref={el => ctaRefs.current[0] = el}
                            className="w-full sm:w-auto px-8 py-3.5 bg-black text-white text-[15px] font-medium rounded-full shadow-md hover:bg-[#1d1d1f] hover:scale-[1.02] transition-all"
                        >
                            Start your journey
                        </Link>
                        <button
                            ref={el => ctaRefs.current[1] = el}
                            className="w-full sm:w-auto px-8 py-3.5 bg-white border border-[#e5e5ea] text-[#1d1d1f] text-[15px] font-medium rounded-full hover:bg-[#f5f5f7] transition-all"
                        >
                            View Demo
                        </button>
                    </div>

                    {/* Minimalist Dashboard Preview */}
                    <div className="relative max-w-5xl mx-auto mt-12 bg-[#f5f5f7] p-3 rounded-[2.5rem] border border-[#e5e5ea] shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
                        <div className="bg-white rounded-[2rem] aspect-video border border-[#e5e5ea] flex flex-col overflow-hidden shadow-sm relative">
                            {/* Fake macOS Window Buttons */}
                            <div className="h-12 border-b border-[#e5e5ea] flex items-center px-6 gap-2 bg-[#fbfbfd]">
                                <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                            </div>
                            {/* Fake Content */}
                            <div className="flex-1 w-full flex items-center justify-center overflow-hidden bg-[#fbfbfd]">
                                <img src="/dashboard-preview.png" alt="GoalYatra Dashboard Preview" className="w-full h-auto object-cover shadow-sm" />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Core Value / Features */}
            <section id="features" ref={el => sectionRefs.current[0] = el} className="py-24 bg-[#fbfbfd]">
                <div className="max-w-6xl mx-auto px-6 text-center mb-16">
                    <h2 className="text-4xl font-bold text-[#1d1d1f] mb-4 tracking-tight">Focus on what matters.</h2>
                    <p className="text-[#86868b] text-[18px] max-w-2xl mx-auto font-medium">
                        A suite of elegantly designed tools to keep your productivity flowing naturally.
                    </p>
                </div>

                <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-8 rounded-[2rem] bg-white border border-[#e5e5ea] hover:shadow-[0_10px_40px_rgba(0,0,0,0.04)] transition-all group">
                        <div className="w-12 h-12 bg-[#f5f5f7] rounded-xl flex items-center justify-center mb-8 border border-[#e5e5ea]">
                            <Target size={24} className="text-[#1d1d1f]" strokeWidth={2} />
                        </div>
                        <h3 className="text-[20px] font-semibold text-[#1d1d1f] mb-3">Clarity</h3>
                        <p className="text-[#86868b] text-[15px] leading-relaxed">
                            Define exceptionally clear objectives. Break them down into manageable steps without overwhelming interfaces.
                        </p>
                    </div>
                    <div className="p-8 rounded-[2rem] bg-white border border-[#e5e5ea] hover:shadow-[0_10px_40px_rgba(0,0,0,0.04)] transition-all group">
                        <div className="w-12 h-12 bg-[#f5f5f7] rounded-xl flex items-center justify-center mb-8 border border-[#e5e5ea]">
                            <BarChart3 size={24} className="text-[#1d1d1f]" strokeWidth={2} />
                        </div>
                        <h3 className="text-[20px] font-semibold text-[#1d1d1f] mb-3">Insight</h3>
                        <p className="text-[#86868b] text-[15px] leading-relaxed">
                            Visualize your progress with minimalist, beautiful charts that communicate reality instantly.
                        </p>
                    </div>
                    <div className="p-8 rounded-[2rem] bg-white border border-[#e5e5ea] hover:shadow-[0_10px_40px_rgba(0,0,0,0.04)] transition-all group">
                        <div className="w-12 h-12 bg-[#f5f5f7] rounded-xl flex items-center justify-center mb-8 border border-[#e5e5ea]">
                            <Clock size={24} className="text-[#1d1d1f]" strokeWidth={2} />
                        </div>
                        <h3 className="text-[20px] font-semibold text-[#1d1d1f] mb-3">Momentum</h3>
                        <p className="text-[#86868b] text-[15px] leading-relaxed">
                            Never miss a deadline. Gentle, timely reminders keep your momentum steady day after day.
                        </p>
                    </div>
                </div>
            </section>

            {/* How it Works / Timeline */}
            <section id="how-it-works" ref={el => sectionRefs.current[1] = el} className="py-24 bg-white border-y border-[#e5e5ea]">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="mb-20">
                        <h2 className="text-4xl font-bold text-[#1d1d1f] tracking-tight">The workflow.</h2>
                    </div>

                    <div className="relative ml-6 md:ml-0 md:max-w-3xl md:mx-auto">
                        <div className="absolute left-0 md:left-1/2 top-4 bottom-4 w-px bg-[#e5e5ea] md:-translate-x-1/2"></div>

                        {/* Step 1 */}
                        <div className="relative flex flex-col md:flex-row items-center gap-10 mb-20 md:text-right">
                            <div className="flex-1 w-full pl-12 md:pl-0">
                                <h4 className="text-[22px] font-semibold text-[#1d1d1f] mb-2">Create</h4>
                                <p className="text-[#86868b] text-[16px]">Set your primary objective and map out the crucial milestones.</p>
                            </div>
                            <div className="absolute left-[-12px] md:relative md:left-auto z-10 w-6 h-6 rounded-full bg-white border-4 border-black box-content"></div>
                            <div className="flex-1 hidden md:block text-left">
                                <p className="text-[13px] font-semibold text-[#86868b] uppercase tracking-wider">Step 1</p>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="relative flex flex-col md:flex-row items-center gap-10 mb-20">
                            <div className="flex-1 hidden md:block text-right">
                                <p className="text-[13px] font-semibold text-[#86868b] uppercase tracking-wider">Step 2</p>
                            </div>
                            <div className="absolute left-[-12px] md:relative md:left-auto z-10 w-6 h-6 rounded-full bg-white border-4 border-[#86868b] box-content"></div>
                            <div className="flex-1 w-full pl-12 md:pl-0 text-left">
                                <h4 className="text-[22px] font-semibold text-[#1d1d1f] mb-2">Execute</h4>
                                <p className="text-[#86868b] text-[16px]">Tackle daily tasks with a distraction-free, hyper-focused interface.</p>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="relative flex flex-col md:flex-row items-center gap-10 md:text-right">
                            <div className="flex-1 w-full pl-12 md:pl-0">
                                <h4 className="text-[22px] font-semibold text-[#1d1d1f] mb-2">Reflect</h4>
                                <p className="text-[#86868b] text-[16px]">Review elegant analytical insights to ensure you are on the right path.</p>
                            </div>
                            <div className="absolute left-[-12px] md:relative md:left-auto z-10 w-6 h-6 rounded-full bg-white border-4 border-[#e5e5ea] box-content"></div>
                            <div className="flex-1 hidden md:block text-left">
                                <p className="text-[13px] font-semibold text-[#86868b] uppercase tracking-wider">Step 3</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-32 px-6 bg-[#fbfbfd]">
                <div className="max-w-4xl mx-auto bg-black rounded-[3rem] p-12 md:p-20 text-center items-center shadow-[0_20px_50px_rgba(0,0,0,0.15)] theme-dark">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Ready to begin?</h2>
                    <p className="text-[#86868b] max-w-xl mx-auto mb-10 text-[18px]">
                        Join the professionals who elevate their productivity with GoalYatra.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/register" className="w-full sm:w-auto px-8 py-3.5 bg-white text-black text-[15px] font-medium rounded-full hover:scale-[1.02] transition-transform">Get Started Free</Link>
                        <Link to="/login" className="w-full sm:w-auto px-8 py-3.5 border border-[#333336] text-white text-[15px] font-medium rounded-full hover:bg-[#1d1d1f] transition-colors">Sign In</Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-6 md:px-12 bg-white border-t border-[#e5e5ea]">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-2">
                        <Zap size={16} className="text-[#1d1d1f] fill-black" />
                        <span className="text-[17px] font-bold text-[#1d1d1f] tracking-tight">GoalYatra</span>
                    </div>

                    <div className="flex gap-8 text-[13px] text-[#86868b] font-medium">
                        <a href="#" className="hover:text-[#1d1d1f]">Privacy</a>
                        <a href="#" className="hover:text-[#1d1d1f]">Terms</a>
                        <a href="#" className="hover:text-[#1d1d1f]">Contact</a>
                    </div>

                    <p className="text-[13px] text-[#86868b] font-medium">© 2024 GoalYatra Inc.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;

