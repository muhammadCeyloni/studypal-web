import React from 'react';

// Added isTopRanked prop to strictly control the green highlight
export default function CourseCard({ course, isTopRanked, searchType }) {
  const isRAG = !!course.explanation;
  const isSemantic = !!course.similarity;
  
  // Only glow green if the user specifically used AI Recommend AND it's the #1 ranked course
  const isTopMatch = searchType === 'recommend' && isTopRanked;
  
  const matchScore = course.match_score || (course.score ? course.score * 10 : null);
  const fee = course.tuition_fee_total || course.estimated_fee_lkr;
  const formatFee = (f) => f ? `LKR ${(f / 1000000).toFixed(1)}M` : "Fee TBA";

  // Use Picsum with the unique course ID to guarantee a different image for every single course
  const seed = course._id || course.course_name.replace(/\s/g, '');
  const displayImage = course.image_url || `https://picsum.photos/seed/${seed}/600/400`;

  const getRelevantImage = (title) => {
    const t = (title || "").toLowerCase();

    // High-quality, specific Unsplash IDs matching your courses
    if (t.includes('data') || t.includes('analytic') || t.includes('ai')) return "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop"; 
    if (t.includes('software') || t.includes('comput') || t.includes('program')) return "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop";
    if (t.includes('cyber') || t.includes('security') || t.includes('network')) return "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop";
    if (t.includes('business') || t.includes('mba') || t.includes('management') || t.includes('marketing')) return "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop";
    if (t.includes('design') || t.includes('art') || t.includes('media')) return "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=600&auto=format&fit=crop";
    
    // Reliable fallback
    return "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600&auto=format&fit=crop";
  };

  

  return (
    <div className={`group bg-white dark:bg-slate-900 border ${isTopMatch ? 'border-green-500 shadow-[0_0_25px_rgba(34,197,94,0.15)]' : 'border-slate-200 dark:border-slate-800'} rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col relative`}>
      
      <div className="h-48 bg-slate-200 relative overflow-hidden shrink-0">
        <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={displayImage} alt={course.course_name} />
        
        <div className="absolute top-4 left-4 flex flex-col gap-2">
            <span className="bg-slate-900/80 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1">
                <span className="material-symbols-outlined !text-[12px]">travel_explore</span> Scraped Data
            </span>
        </div>

        <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
          {matchScore && (
              <div className={`text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg backdrop-blur-md ${isTopMatch ? 'bg-green-500 text-white animate-pulse' : 'bg-primary/90 text-white'}`}>
                {isTopMatch && <span className="material-symbols-outlined !text-[14px]">stars</span>}
                {matchScore}% AI Match
              </div>
          )}
        </div>
      </div>
      
      <div className="p-6 flex flex-col grow relative z-10 bg-white dark:bg-slate-900">
        <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-2">{course.institute}</div>
        <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">{course.course_name}</h3>
        
        {/* AI Analysis Container with reduced rounding (rounded-md) */}
        {(isRAG || isSemantic) && (
            <div className={`mt-4 p-3 rounded-md border ${isTopMatch ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800' : 'bg-primary/5 border-primary/10 dark:bg-primary/10'}`}>
                <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-wider mb-1 ${isTopMatch ? 'text-green-600 dark:text-green-400' : 'text-primary'}`}>
                    <span className="material-symbols-outlined !text-[14px]">psychology</span> {isTopMatch ? "Top AI Recommendation" : "AI Analysis"}
                </div>
                {isRAG && <p className="text-xs text-slate-600 dark:text-slate-300 italic">"{course.explanation}"</p>}
                {isSemantic && course.reasons && (
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                        {course.reasons.map((reason, idx) => (
                            <li key={idx} className="flex items-center gap-1">
                                <span className="material-symbols-outlined !text-[12px] text-green-500">check</span>{reason}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        )}
        
        <div className="flex items-center gap-4 text-sm text-slate-500 mt-auto pt-6">
          <span className="flex items-center gap-1"><span className="material-symbols-outlined !text-sm">schedule</span>{course.duration_years || "N/A"} Yrs</span>
          <span className="flex items-center gap-1"><span className="material-symbols-outlined !text-sm">payments</span>{formatFee(fee)}</span>
        </div>
        
        <a href={course.url || "#"} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-center w-full py-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl font-bold text-slate-700 dark:text-slate-200 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300">
          View Course <span className="material-symbols-outlined ml-2 !text-lg group-hover:translate-x-1 transition-transform">open_in_new</span>
        </a>
      </div>
    </div>
  );
}