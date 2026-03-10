import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
    const [headerSearch, setHeaderSearch] = useState('');
    const [isDark, setIsDark] = useState(false);

    // Toggle Dark Mode function
    const toggleDarkMode = () => {
        const html = document.documentElement;
        html.classList.toggle('dark');
        setIsDark(html.classList.contains('dark'));
    };

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-primary/10 glass-panel transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    
                    <div className="flex items-center gap-8">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined !text-xl">school</span>
                            </div>
                            <span className="text-xl font-extrabold tracking-tight text-primary">StudyPal</span>
                        </Link>
                        
                        <div className="hidden md:flex items-center gap-6">
                            <Link to="/courses" className="text-sm font-medium hover:text-primary transition-colors text-slate-600 dark:text-slate-300">All Courses</Link>
                            <Link to="/universities" className="text-sm font-medium hover:text-primary transition-colors text-slate-600 dark:text-slate-300">Universities</Link>
                            <Link to="/compare" className="text-sm font-medium hover:text-primary transition-colors text-slate-600 dark:text-slate-300">Compare</Link>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <form className="hidden lg:flex items-center bg-primary/5 dark:bg-primary/10 rounded-full px-4 py-1.5 border border-primary/10 focus-within:border-primary/30 transition-colors">
                            <span className="material-symbols-outlined text-primary text-xl">search</span>
                            <input 
                                className="bg-transparent border-none outline-none focus:ring-0 text-sm w-48 placeholder:text-slate-400 px-2 text-slate-900 dark:text-slate-100" 
                                placeholder="Search courses..." 
                                type="text"
                                value={headerSearch}
                                onChange={(e) => setHeaderSearch(e.target.value)}
                            />
                        </form>

                        {/* Theme Toggle Button */}
                        <button 
                            onClick={toggleDarkMode}
                            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors flex items-center justify-center"
                            aria-label="Toggle Dark Mode"
                        >
                            <span className="material-symbols-outlined">
                                {isDark ? 'light_mode' : 'dark_mode'}
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}