import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap } from 'lucide-react';

const RegisterPage = () => {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-[#fbfbfd] flex flex-col items-center justify-center p-6 sm:p-12">
            <Link to="/" className="flex items-center gap-2.5 mb-8 group">
                <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    <Zap size={20} className="text-white fill-white" />
                </div>
                <span className="text-[26px] font-bold text-[#1d1d1f] tracking-tight">GoalYatra</span>
            </Link>

            <div className="w-full max-w-[460px] bg-white rounded-3xl border border-[#e5e5ea]/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 sm:p-10">
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-semibold text-[#1d1d1f] tracking-tight mb-2">Create Account</h1>
                    <p className="text-[#86868b] text-[15px]">Your journey towards goals starts here.</p>
                </div>

                <div className="flex bg-[#f5f5f7] p-1 rounded-full mb-8">
                    <Link to="/login" className="flex-1 py-2.5 text-center text-[14px] font-medium text-[#86868b] rounded-full hover:text-[#1d1d1f] transition-all">Sign In</Link>
                    <button type="button" className="flex-1 py-2.5 bg-white text-[#1d1d1f] shadow-sm rounded-full font-semibold text-[14px] border border-[#e5e5ea]/50">Register</button>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <input
                                type="text"
                                required
                                placeholder="First Name"
                                className="w-full bg-[#f5f5f7] border border-transparent rounded-2xl py-3.5 px-4 text-[15px] text-[#1d1d1f] placeholder:text-[#86868b] focus:bg-white focus:border-[#d1d1d6] focus:ring-4 focus:ring-black/5 hover:bg-[#e5e5ea]/60 transition-all outline-none"
                            />
                        </div>
                        <div>
                            <input
                                type="text"
                                required
                                placeholder="Last Name"
                                className="w-full bg-[#f5f5f7] border border-transparent rounded-2xl py-3.5 px-4 text-[15px] text-[#1d1d1f] placeholder:text-[#86868b] focus:bg-white focus:border-[#d1d1d6] focus:ring-4 focus:ring-black/5 hover:bg-[#e5e5ea]/60 transition-all outline-none"
                            />
                        </div>
                    </div>
                    <div>
                        <input
                            type="email"
                            required
                            placeholder="Email Address"
                            className="w-full bg-[#f5f5f7] border border-transparent rounded-2xl py-3.5 px-4 text-[15px] text-[#1d1d1f] placeholder:text-[#86868b] focus:bg-white focus:border-[#d1d1d6] focus:ring-4 focus:ring-black/5 hover:bg-[#e5e5ea]/60 transition-all outline-none"
                        />
                    </div>
                    <div>
                        <input
                            type="password"
                            required
                            placeholder="Password"
                            className="w-full bg-[#f5f5f7] border border-transparent rounded-2xl py-3.5 px-4 text-[15px] text-[#1d1d1f] placeholder:text-[#86868b] focus:bg-white focus:border-[#d1d1d6] focus:ring-4 focus:ring-black/5 hover:bg-[#e5e5ea]/60 transition-all outline-none"
                        />
                    </div>

                    <button type="submit" className="w-full bg-black text-white font-medium text-[15px] py-3.5 rounded-full shadow-md hover:bg-[#1d1d1f] hover:scale-[1.02] transition-all mt-6">
                        Join GoalYatra
                    </button>
                </form>

                <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-[#e5e5ea]"></div>
                    </div>
                    <div className="relative flex justify-center text-[11px] font-semibold uppercase tracking-wider text-[#86868b]">
                        <span className="bg-white px-3">Or continue with</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <button type="button" onClick={() => navigate('/')} className="flex items-center justify-center gap-2.5 py-3 border border-[#e5e5ea] rounded-full hover:bg-[#f5f5f7] transition-colors text-[#1d1d1f] font-medium text-[14px]">
                        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-[18px] h-[18px]" alt="Google" />
                        Google
                    </button>
                    <button type="button" className="flex items-center justify-center gap-2.5 py-3 border border-[#e5e5ea] rounded-full hover:bg-[#f5f5f7] transition-colors text-[#1d1d1f] font-medium text-[14px]">
                        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/facebook.svg" className="w-[18px] h-[18px]" alt="Facebook" />
                        Facebook
                    </button>
                </div>

                <p className="text-center mt-8 text-[14px] text-[#86868b]">
                    Already have an account? <Link to="/login" className="text-[#007aff] hover:underline font-medium">Sign In</Link>
                </p>
            </div>

            <p className="mt-8 text-center text-[12px] text-[#86868b]">
                © 2024 GoalYatra. All rights reserved. By joining, you agree to our Terms.
            </p>
        </div>
    );
};

export default RegisterPage;
