import React, { useState, useEffect } from 'react';
import { api } from '../api/client';
import CourseCard from '../components/CourseCard';
import Footer from '../components/Footer';

export default function AllCourses() {
    const [courses, setCourses] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All'); // All, Undergraduate, Postgraduate
    const [isLoading, setIsLoading] = useState(true);

    // Fetch all courses from backend when page loads
    useEffect(() => {
        const fetchCourses = async () => {
            setIsLoading(true);
            const data = await api.getAllCourses();
            setCourses(data);
            setIsLoading(false);
        };
        fetchCourses();
    }, []);

    // Standard JavaScript Filtering (No AI needed for basic browsing)
    const filteredCourses = courses.filter(course => {
        const matchesSearch = (course.course_name?.toLowerCase() || "").includes(searchQuery.toLowerCase()) || 
                              (course.institute?.toLowerCase() || "").includes(searchQuery.toLowerCase());
        const matchesFilter = activeFilter === 'All' || course.level === activeFilter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-grow max-w-7xl mx-auto px-4 py-12 w-full">
                
                {/* Header & Standard Search */}
                <div className="mb-12 space-y-6">
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">Browse All Courses</h1>
                    <p className="text-lg text-slate-500 max-w-2xl">Explore our complete database of scraped university degrees. Use the AI Search on the home page for smart semantic matching.</p>
                    
                    <div className="flex flex-col md:flex-row gap-4 pt-4">
                        <div className="relative flex-grow">
                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                            <input 
                                type="text" 
                                placeholder="Search by course name or institute..." 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-primary outline-none transition-colors"
                            />
                        </div>
                        {/* Filter Tabs */}
                        <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl shrink-0">
                            {['All', 'Undergraduate', 'Postgraduate'].map(tab => (
                                <button 
                                    key={tab}
                                    onClick={() => setActiveFilter(tab)}
                                    className={`px-6 py-3 rounded-lg text-sm font-bold transition-all ${activeFilter === tab ? 'bg-white dark:bg-slate-700 shadow text-primary' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Course Grid */}
                {isLoading ? (
                    <div className="flex justify-center py-20"><span className="material-symbols-outlined animate-spin text-primary text-4xl">autorenew</span></div>
                ) : (
                    <>
                        <div className="text-sm font-bold text-slate-400 mb-6 uppercase tracking-wider">Showing {filteredCourses.length} results</div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredCourses.map(course => <CourseCard key={course._id} course={course} />)}
                        </div>
                        {filteredCourses.length === 0 && (
                            <div className="text-center py-20 text-slate-500">No courses match your basic search. Try adjusting your filters!</div>
                        )}
                    </>
                )}
            </main>
            <Footer />
        </div>
    );
}