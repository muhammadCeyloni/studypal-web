import React, { useState } from 'react';

export default function SearchBar() {
  // This state holds whatever the user types into the box
  const [query, setQuery] = useState('');

  // This function will eventually send the query to your Node.js backend
  const handleSearch = (e) => {
    e.preventDefault(); // Prevents the page from refreshing
    console.log("Searching for:", query);
    alert(`Ready to send this to the AI backend: "${query}"`);
  };

  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <div className="bg-white dark:bg-slate-900 rounded-xl p-4 md:p-8 shadow-2xl shadow-primary/5 border border-primary/10">
        
        {/* Search Toggle Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-full">
            <button className="px-6 py-2.5 rounded-full bg-white dark:bg-slate-700 shadow-md text-sm font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined !text-lg">search_spark</span> Semantic Search
            </button>
            <button className="px-6 py-2.5 rounded-full text-sm font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 flex items-center gap-2">
              <span className="material-symbols-outlined !text-lg">magic_button</span> Smart Recommend
            </button>
          </div>
        </div>

        {/* Search Input Form */}
        <form onSubmit={handleSearch} className="space-y-6">
          <div className="relative group">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-primary !text-2xl">auto_awesome</span>
            </div>
            
            <input 
              className="w-full pl-14 pr-32 py-5 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-primary/30 outline-none rounded-2xl text-xl placeholder:text-slate-400 transition-all" 
              placeholder="e.g. computer science degree with data science focus" 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            
            <div className="absolute inset-y-2 right-2 flex gap-1">
              <button type="button" className="h-full px-4 rounded-xl text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                <span className="material-symbols-outlined">mic</span>
              </button>
              <button type="submit" className="h-full bg-primary text-white px-6 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity">
                Search
              </button>
            </div>
          </div>

          {/* Quick Search Tags */}
          <div className="flex flex-wrap gap-2 items-center text-sm">
            <span className="text-slate-500 font-medium">Quick Search:</span>
            {["Software Engineering", "Business Analytics", "Digital Marketing", "Psychology"].map((tag) => (
              <button 
                key={tag}
                type="button" 
                onClick={() => setQuery(tag)} 
                className="px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 hover:border-primary/30 transition-colors text-slate-700 dark:text-slate-300"
              >
                {tag}
              </button>
            ))}
          </div>
        </form>

      </div>
    </section>
  );
}