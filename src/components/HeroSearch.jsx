import React, { useState } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function HeroSearch({ onSearchStart, onSearchResults }) {
  const { requireAuth } = useAuth();
  const [activeTab, setActiveTab] = useState('semantic'); 
  const [query, setQuery] = useState('');
  
  const [level, setLevel] = useState('');
  const [duration, setDuration] = useState('');
  const [budget, setBudget] = useState('');
  const [intake, setIntake] = useState('');

  const suggestions = ["Data Science", "Cyber Security", "MBA", "Software Engineering"];

  const handleTabSwitch = (tab) => {
      if (tab === 'recommend') {
          requireAuth(() => setActiveTab('recommend'));
      } else {
          setActiveTab('semantic');
      }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    onSearchStart(true); 

    try {
        let data = [];
        if (activeTab === 'semantic') {
            data = await api.semanticSearch(query);
        } else {
            let numericBudget = 5000000; 
            if (budget.includes('500k')) numericBudget = 1000000;
            if (budget.includes('2M')) numericBudget = 2500000;
            const recData = await api.aiRecommend(query, level, numericBudget);
            data = recData.map(course => ({
                ...course,
                match_score: course.match_score || (course.score * 10) || 85, 
                tuition_fee_total: course.tuition_fee_total || course.estimated_fee_lkr || 0
            }));
        }
        onSearchResults(data, activeTab);
    } catch (err) {
        onSearchResults([], activeTab); 
    } finally {
        onSearchStart(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto -mt-8 relative z-10 px-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl shadow-primary/10 border border-slate-200 dark:border-slate-800 p-6 md:p-8">

        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-full relative overflow-x-auto max-w-full">
            <button type="button" onClick={() => handleTabSwitch('semantic')} className={`relative z-10 px-4 md:px-6 py-2.5 rounded-full text-xs md:text-sm font-bold flex items-center gap-2 transition-all duration-300 ${activeTab === 'semantic' ? 'text-primary bg-white dark:bg-slate-700 shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'}`}>
              <span className="material-symbols-outlined !text-lg">search</span> Quick AI Search
            </button>
            <button type="button" onClick={() => handleTabSwitch('recommend')} className={`relative z-10 px-4 md:px-6 py-2.5 rounded-full text-xs md:text-sm font-bold flex items-center gap-2 transition-all duration-300 ${activeTab === 'recommend' ? 'text-primary bg-white dark:bg-slate-700 shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'}`}>
              <span className="material-symbols-outlined !text-lg">magic_button</span> AI Recommend <span className="material-symbols-outlined !text-[12px] text-amber-500">lock</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSearch} className="space-y-4">
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 md:left-5 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-primary !text-xl md:!text-2xl transition-all duration-300">
                {activeTab === 'semantic' ? 'manage_search' : 'psychology'}
              </span>
            </div>
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={activeTab === 'semantic' ? "Search for any course, concept, or outcome..." : "List your interests, goals, and ideal career..."} className="w-full pl-12 md:pl-14 pr-24 md:pr-32 py-4 md:py-5 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary/30 outline-none rounded-2xl text-base md:text-lg placeholder:text-slate-400 text-slate-900 dark:text-white"/>
            <div className="absolute inset-y-2 right-2 flex gap-2">
              <button type="submit" className="h-full bg-primary text-white px-4 md:px-8 rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 transition-colors shadow-lg">
                <span className="hidden md:block">Search</span>
                <span className="material-symbols-outlined md:hidden">search</span>
              </button>
            </div>
          </div>

          {/* Brought back the Suggestions! */}
          <div className="flex flex-wrap items-center gap-2 px-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">Suggestions:</span>
            {suggestions.map(tag => (
              <button key={tag} type="button" onClick={() => setQuery(tag)} className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-primary hover:text-white transition-colors cursor-pointer">
                {tag}
              </button>
            ))}
          </div>

          {/* Brought back the Filters for AI Recommend! */}
          <div className={`grid transition-all duration-500 ease-in-out ${activeTab === 'recommend' ? 'grid-rows-[1fr] opacity-100 pt-4' : 'grid-rows-[0fr] opacity-0 pt-0'}`}>
            <div className="overflow-hidden">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-slate-100 dark:border-slate-800 pt-6">
                
                <div className="group relative flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Level</label>
                    <select value={level} onChange={(e) => setLevel(e.target.value)} className="w-full appearance-none bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 outline-none">
                        <option value="">Any</option>
                        <option value="Undergraduate">Undergraduate</option>
                        <option value="Postgraduate">Postgraduate</option>
                    </select>
                </div>
                
                <div className="group relative flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Duration</label>
                    <select value={duration} onChange={(e) => setDuration(e.target.value)} className="w-full appearance-none bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 outline-none">
                        <option value="">Any</option>
                        <option value="3">3 Years</option>
                        <option value="4">4 Years+</option>
                    </select>
                </div>

                <div className="group relative flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Max Budget</label>
                    <select value={budget} onChange={(e) => setBudget(e.target.value)} className="w-full appearance-none bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 outline-none">
                        <option value="">Any</option>
                        <option value="< 500k LKR">&lt; 500k LKR</option>
                        <option value="1M - 2M LKR">1M - 2M LKR</option>
                    </select>
                </div>

                <div className="group relative flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Intake</label>
                    <select value={intake} onChange={(e) => setIntake(e.target.value)} className="w-full appearance-none bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 outline-none">
                        <option value="">Any</option>
                        <option value="Jan/Feb">Jan / Feb</option>
                        <option value="Sep/Oct">Sep / Oct</option>
                    </select>
                </div>

              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}