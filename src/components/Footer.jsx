import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-center md:text-left">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 text-primary mb-4 justify-center md:justify-start">
                            <span className="material-symbols-outlined text-3xl font-bold">school</span>
                            <span className="text-2xl font-black text-slate-900 dark:text-white">StudyPal</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto md:mx-0">
                            Empowering Sri Lankan students with AI-driven insights to find their perfect degree, faster.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">Platform</h4>
                        <ul className="space-y-2 text-slate-500 dark:text-slate-400 text-sm">
                            <li><a href="#" className="hover:text-primary transition-colors">Semantic Search</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">AI Advisor</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Compare Courses</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">Institutes</h4>
                        <ul className="space-y-2 text-slate-500 dark:text-slate-400 text-sm">
                            <li><a href="#" className="hover:text-primary transition-colors">Partner With Us</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Dashboard Login</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
                    <p>© 2026 StudyPal AI. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}