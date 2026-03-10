import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';

export default function Compare() {
  const { isLoggedIn, requireAuth } = useAuth();
  const navigate = useNavigate();

  const [availableCourses, setAvailableCourses] = useState([]);
  const [compareList, setCompareList] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
      if (!isLoggedIn) {
          requireAuth(() => {}); 
          navigate('/'); 
      }
  }, [isLoggedIn, navigate, requireAuth]);

  useEffect(() => {
    if (isLoggedIn) {
        const savedRecommendations = JSON.parse(localStorage.getItem('studyPalRecommendations') || '[]');
        setAvailableCourses(savedRecommendations);
        if (savedRecommendations.length >= 2) {
            setCompareList(savedRecommendations.slice(0, 2));
        } else {
            setCompareList(savedRecommendations);
        }
    }
  }, [isLoggedIn]);

  const removeCourse = (id) => setCompareList(compareList.filter(c => c._id !== id));
  
  const addCourse = (course) => {
    // Limited to maximum 3 courses
    if (compareList.length < 3 && !compareList.find(c => c._id === course._id)) {
        setCompareList([...compareList, course]);
    }
    setShowDropdown(false);
  };

  const exportToCSV = () => {
    if (compareList.length === 0) return;
    
    let csvContent = "data:text/csv;charset=utf-8,Feature," + compareList.map(c => `"${c.course_name}"`).join(",") + "\n";
    csvContent += "Institute," + compareList.map(c => `"${c.institute}"`).join(",") + "\n";
    csvContent += "Duration," + compareList.map(c => `"${c.duration_years} Years"`).join(",") + "\n";
    csvContent += "Total Fee (LKR)," + compareList.map(c => `"${c.tuition_fee_total || c.estimated_fee_lkr || 'N/A'}"`).join(",") + "\n";
    csvContent += "Level," + compareList.map(c => `"${c.level}"`).join(",") + "\n";
    
    // Added AI Recommendation logic to CSV
    csvContent += "AI Logic," + compareList.map(c => `"${(c.explanation || 'Matched via Semantic Search').replace(/"/g, '""')}"`).join(",") + "\n";

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "StudyPal_Comparison.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isLoggedIn) return null; 

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow max-w-7xl mx-auto px-4 py-12 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">Compare Courses</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">Side-by-side analysis of your top AI recommended choices.</p>
          </div>
          <button onClick={exportToCSV} className="flex items-center justify-center px-6 py-2.5 rounded-full bg-primary text-white font-bold shadow-md hover:bg-primary/90 transition-all gap-2">
            <span className="material-symbols-outlined !text-lg">download</span> Export as CSV
          </button>
        </div>

        {compareList.length === 0 ? (
             <div className="text-center py-20 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                <span className="material-symbols-outlined text-5xl text-slate-300 mb-4 block">compare</span>
                <p className="text-slate-500">No courses selected. Use the AI Search first!</p>
             </div>
        ) : (
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl shadow-primary/5 overflow-visible border border-slate-200 dark:border-slate-800">
            <div className="overflow-x-auto pb-8">
                <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                    <th className="p-6 text-sm font-black text-slate-400 uppercase tracking-widest w-1/4">Feature</th>
                    
                    {compareList.map((course, idx) => (
                        <th key={course._id} className="p-6 w-1/4 relative group border-l border-slate-200 dark:border-slate-800 align-top">
                        <span className="text-primary text-xs font-bold mb-1 block">COURSE 0{idx + 1}</span>
                        <span className="text-lg font-black text-slate-900 dark:text-white line-clamp-2">{course.course_name}</span>
                        <button onClick={() => removeCourse(course._id)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors bg-white dark:bg-slate-800 rounded-full p-1 shadow-sm">
                            <span className="material-symbols-outlined !text-lg block">close</span>
                        </button>
                        </th>
                    ))}

                    {/* Restricted to 3 comparisons */}
                    {compareList.length < 3 && (
                        <th className="p-6 w-1/4 border-l border-slate-200 dark:border-slate-800 relative align-top">
                        <button onClick={() => setShowDropdown(!showDropdown)} className="w-full h-full min-h-[100px] border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-2xl flex flex-col items-center justify-center gap-2 hover:border-primary hover:bg-primary/5 transition-all text-slate-400 hover:text-primary group">
                            <span className="material-symbols-outlined text-3xl group-hover:scale-110 transition-transform">add_circle</span>
                            <span className="text-xs uppercase font-bold tracking-widest">Add Course</span>
                        </button>

                        {showDropdown && (
                            // Reduced rounding to rounded-md
                            <div className="absolute top-full left-6 right-6 mt-2 bg-white dark:bg-slate-800 rounded-md shadow-xl border border-slate-200 dark:border-slate-700 z-50 p-2 flex flex-col gap-1 max-h-60 overflow-y-auto">
                                <div className="text-xs font-bold text-slate-400 p-2 uppercase">From AI Recommendations</div>
                                {availableCourses.map(c => {
                                    if (compareList.find(added => added._id === c._id)) return null;
                                    return (
                                        <button key={c._id} onClick={() => addCourse(c)} className="text-left p-3 text-sm font-semibold rounded-md hover:bg-primary/10 hover:text-primary transition-colors truncate">
                                            {c.course_name} <span className="text-slate-400 font-normal">({c.institute})</span>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                        </th>
                    )}
                    {compareList.length === 2 && <th className="p-6 w-1/4 border-l border-slate-200 dark:border-slate-800"></th>}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="p-6 font-bold text-slate-500 uppercase text-xs tracking-wider">Institute</td>
                        {compareList.map(c => <td key={c._id} className="p-6 font-bold text-slate-800 dark:text-slate-200 border-l border-slate-100 dark:border-slate-800">{c.institute}</td>)}
                        {compareList.length < 3 && <td className="border-l border-slate-100 dark:border-slate-800"></td>}
                        {compareList.length === 1 && <td className="border-l border-slate-100 dark:border-slate-800"></td>}
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="p-6 font-bold text-slate-500 uppercase text-xs tracking-wider">Duration</td>
                        {compareList.map(c => <td key={c._id} className="p-6 font-bold text-slate-800 dark:text-slate-200 border-l border-slate-100 dark:border-slate-800">{c.duration_years} Years</td>)}
                        {compareList.length < 3 && <td className="border-l border-slate-100 dark:border-slate-800"></td>}
                        {compareList.length === 1 && <td className="border-l border-slate-100 dark:border-slate-800"></td>}
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="p-6 font-bold text-slate-500 uppercase text-xs tracking-wider">Total Fee</td>
                        {compareList.map(c => <td key={c._id} className="p-6 font-black text-xl text-primary border-l border-slate-100 dark:border-slate-800">LKR {(c.tuition_fee_total || c.estimated_fee_lkr || 0).toLocaleString()}</td>)}
                        {compareList.length < 3 && <td className="border-l border-slate-100 dark:border-slate-800"></td>}
                        {compareList.length === 1 && <td className="border-l border-slate-100 dark:border-slate-800"></td>}
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="p-6 font-bold text-slate-500 uppercase text-xs tracking-wider align-top">AI Logic</td>
                        {compareList.map(c => (
                        <td key={c._id} className="p-6 border-l border-slate-100 dark:border-slate-800">
                            <p className="text-xs text-slate-600 dark:text-slate-400 italic">"{c.explanation || "Matched via Semantic Search"}"</p>
                        </td>
                        ))}
                        {compareList.length < 3 && <td className="border-l border-slate-100 dark:border-slate-800"></td>}
                        {compareList.length === 1 && <td className="border-l border-slate-100 dark:border-slate-800"></td>}
                    </tr>
                </tbody>
                </table>
            </div>
            </div>
        )}
      </main>
      <Footer />
    </div>
  );
}