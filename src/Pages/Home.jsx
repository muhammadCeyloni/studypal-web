import React, { useState } from 'react';
import HeroSearch from '../components/HeroSearch';
import CourseCard from '../components/CourseCard';
import Footer from '../components/Footer';

// These initial courses have NO match_score, explanation, or similarity
const initialTrendingCourses = [
    { _id: "t1", course_name: "BSc (Hons) Computer Science", institute: "IIT Sri Lanka", duration_years: 4, tuition_fee_total: 1200000, url: "https://iit.ac.lk" },
    { _id: "t2", course_name: "BSc (Hons) Software Engineering", institute: "SLIIT", duration_years: 4, tuition_fee_total: 1500000, url: "https://sliit.lk" },
    { _id: "t3", course_name: "BSc Data Science & Analytics", institute: "NSBM Green University", duration_years: 3, tuition_fee_total: 1100000, url: "https://nsbm.ac.lk" }
];

export default function Home() {
  const [isSearching, setIsSearching] = useState(false);
  const [displayedCourses, setDisplayedCourses] = useState(initialTrendingCourses);
  const [searchTypeUsed, setSearchTypeUsed] = useState(null);

  const handleSearchResults = (results, searchTabType) => {
      if (results && results.length > 0) {
          // Save the fresh results to local storage for the Compare page
          localStorage.setItem('studyPalRecommendations', JSON.stringify(results));
          setDisplayedCourses(results);
          setSearchTypeUsed(searchTabType);
      } else {
          setDisplayedCourses([]);
      }
  };

  const isShowingTrending = displayedCourses === initialTrendingCourses;

  return (
    <>
      <header className="relative pt-12 md:pt-20 pb-20 md:pb-24 px-4 overflow-hidden">
        {/* ... keep hero background and text ... */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-7xl font-black leading-[1.1] tracking-tight text-slate-900 dark:text-white">
            Find your perfect degree with <span className="bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">StudyPal AI</span>
          </h1>
          <p className="text-base md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-medium">
            AI career pathway advisor on selecting your next step in private sector universities/institutes in Sri Lanka.
          </p>
        </div>
      </header>

      <HeroSearch 
        onSearchStart={setIsSearching} 
        onSearchResults={handleSearchResults} 
      />

      {isSearching && (
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <div className="relative size-24 md:size-28 flex items-center justify-center mb-8">
            <div className="absolute inset-0 border-4 border-slate-200 dark:border-slate-700 border-t-primary rounded-full animate-spin"></div>
            <span className="material-symbols-outlined text-3xl md:text-4xl text-primary absolute animate-pulse">schema</span>
          </div>
          <div className="text-center space-y-2">
              <p className="text-lg md:text-xl font-black text-slate-900 dark:text-white">Processing Query...</p>
              <div className="flex flex-col text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium space-y-1">
                  <span className="flex items-center justify-center gap-2"><span className="material-symbols-outlined !text-[16px] text-green-500 animate-pulse">check_circle</span> Generating Embeddings</span>
                  <span className="flex items-center justify-center gap-2"><span className="material-symbols-outlined !text-[16px] text-blue-500 animate-pulse">sync</span> Calculating Cosine Similarity</span>
                  <span className="flex items-center justify-center gap-2 opacity-50"><span className="material-symbols-outlined !text-[16px]">psychology</span> AI Analysis...</span>
              </div>
          </div>
        </div>
      )}

      {!isSearching && (
          <section className="max-w-7xl mx-auto px-4 py-16 md:py-24">
            <h2 className="text-2xl md:text-3xl font-black mb-10 text-center text-slate-900 dark:text-white">
                {isShowingTrending ? "Trending Courses" : "Your AI Matches"}
            </h2>
            
            {displayedCourses.length === 0 ? (
                <div className="text-center py-10 text-slate-500">No courses found.</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {displayedCourses.slice(0, 5).map((course, index) => (
                        <CourseCard 
                            key={course._id || course.id || Math.random()} 
                            course={course} 
                            isTopRanked={index === 0 && !isShowingTrending} 
                            searchType={isShowingTrending ? 'none' : searchTypeUsed} 
                        />
                    ))}
                </div>
              )}

{searchTypeUsed === 'recommend' && displayedCourses.length > 0 && (
    <div className="mt-20 border-t border-slate-200 dark:border-slate-800 pt-16 animate-[fadeIn_0.5s_ease-in-out]">
        <div className="text-center mb-10">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-primary !text-3xl">route</span>
                Your Projected Career Pathway
            </h3>
            <p className="text-slate-500 mt-2">Based on your top AI match: <span className="font-bold text-primary">{displayedCourses[0].course_name}</span></p>
        </div>

        {/* Timeline Visualization */}
        <div className="max-w-4xl mx-auto relative border-l-2 border-primary/20 md:border-none">
            {/* Horizontal Line for Desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-primary/20 -translate-y-1/2 rounded-full"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 ml-6 md:ml-0">
                {/* Stage 1 */}
                <div className="relative pt-2 md:pt-12 text-left md:text-center">
                    <div className="absolute top-0 md:top-1/2 left-[-33px] md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 size-4 bg-primary rounded-full shadow-[0_0_10px_#7317cf]"></div>
                    <div className="text-xs font-bold text-primary uppercase mb-1">Year 1-2</div>
                    <div className="font-bold text-slate-900 dark:text-white mb-1">Foundational Study</div>
                    <div className="text-xs text-slate-500">Master core concepts at {displayedCourses[0].institute}.</div>
                </div>
                {/* Stage 2 */}
                <div className="relative pt-2 md:pt-12 text-left md:text-center">
                    <div className="absolute top-0 md:top-1/2 left-[-33px] md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 size-4 bg-white dark:bg-slate-800 border-2 border-primary rounded-full"></div>
                    <div className="text-xs font-bold text-primary uppercase mb-1">Year 3-4</div>
                    <div className="font-bold text-slate-900 dark:text-white mb-1">Specialization</div>
                    <div className="text-xs text-slate-500">Advanced modules & industry placements.</div>
                </div>
                {/* Stage 3 */}
                <div className="relative pt-2 md:pt-12 text-left md:text-center">
                    <div className="absolute top-0 md:top-1/2 left-[-33px] md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 size-4 bg-white dark:bg-slate-800 border-2 border-primary rounded-full"></div>
                    <div className="text-xs font-bold text-primary uppercase mb-1">Graduation</div>
                    <div className="font-bold text-slate-900 dark:text-white mb-1">Enter Workforce</div>
                    <div className="text-xs text-slate-500">High employability via institutional networks.</div>
                </div>
                {/* Stage 4 */}
                <div className="relative pt-2 md:pt-12 text-left md:text-center">
                    <div className="absolute top-0 md:top-1/2 left-[-33px] md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 size-6 bg-primary rounded-full flex items-center justify-center text-white"><span className="material-symbols-outlined !text-[12px]">star</span></div>
                    <div className="text-xs font-bold text-primary uppercase mb-1">Future</div>
                    <div className="font-bold text-slate-900 dark:text-white mb-1">Career Growth</div>
                    <div className="text-xs text-slate-500">Executive roles & international opportunities.</div>
                </div>
            </div>
        </div>
    </div>

            )}
          </section>
      )}

      {/* Only show "How it Works" if they haven't searched yet */}
      {isShowingTrending && (
          <section className="bg-slate-50 dark:bg-slate-800/30 py-16 md:py-24 border-y border-slate-200 dark:border-slate-800 px-4">
              {/* ... keep your how it works code ... */}
          </section>
      )}

      <Footer />
    </>
  );
}