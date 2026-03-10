import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Footer from '../components/Footer';

export default function CourseDetails() {
  const { id } = useParams(); // This grabs the course ID from the URL!

  // Mock data - eventually, you'll fetch this from your Node backend using the 'id'
  const course = {
    course_name: "BSc (Hons) Computer Science",
    institute: "IIT Sri Lanka",
    awarded_by: "University of Westminster, UK",
    duration: "4 Years (Full-time)",
    level: "Undergraduate",
    fee: "LKR 1,200,000+",
    description: "The BSc (Hons) Computer Science program at IIT Sri Lanka, in collaboration with the University of Westminster, is designed to produce highly skilled computing professionals ready for the global tech industry.",
    modules: ["Software Engineering", "AI & Machine Learning", "Algorithms & Data Structures", "Big Data & Databases"],
    requirements: ["GCE Advanced Level: 2 C passes and 1 S pass", "Credit pass for Mathematics in GCE Ordinary Level"],
    image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop"
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-8">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <span className="text-primary font-medium">{course.course_name}</span>
        </nav>

        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-white p-4 shadow-xl shadow-primary/5 border border-primary/5 shrink-0">
                <span className="material-symbols-outlined text-6xl text-primary flex items-center justify-center w-full h-full">account_balance</span>
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white leading-tight">
                  {course.course_name}
                </h1>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="flex items-center gap-1 text-primary font-bold">
                    <span className="material-symbols-outlined text-sm">school</span>
                    {course.institute}
                  </span>
                  <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 font-medium">
                    <span className="material-symbols-outlined text-sm">verified</span>
                    Awarded by {course.awarded_by}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-primary/25 hover:scale-105 transition-transform flex items-center gap-2">
                Apply Now <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
              <button className="bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-8 py-3 rounded-full font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">bookmark_add</span> Save for Later
              </button>
            </div>
          </div>

          {/* Stats Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-xl shadow-primary/5 border border-slate-100 dark:border-slate-800 grid grid-cols-1 gap-6 h-fit">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary"><span className="material-symbols-outlined">schedule</span></div>
              <div><p className="text-sm text-slate-500 font-bold uppercase">Duration</p><p className="text-lg font-black">{course.duration}</p></div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary"><span className="material-symbols-outlined">school</span></div>
              <div><p className="text-sm text-slate-500 font-bold uppercase">Level</p><p className="text-lg font-black">{course.level}</p></div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary"><span className="material-symbols-outlined">payments</span></div>
              <div><p className="text-sm text-slate-500 font-bold uppercase">Total Fee</p><p className="text-lg font-black text-primary">{course.fee}</p></div>
            </div>
          </div>
        </section>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-black mb-6 flex items-center gap-2"><span className="material-symbols-outlined text-primary">info</span> Course Overview</h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{course.description}</p>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-6 flex items-center gap-2"><span className="material-symbols-outlined text-primary">list_alt</span> Key Modules</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.modules.map((mod, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                    <div className="size-10 bg-primary/5 rounded-xl flex items-center justify-center text-primary"><span className="material-symbols-outlined">check_circle</span></div>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{mod}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-6 flex items-center gap-2"><span className="material-symbols-outlined text-primary">verified_user</span> Entry Requirements</h2>
              <ul className="space-y-4">
                {course.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <span className="material-symbols-outlined text-green-500 shrink-0">task_alt</span>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{req}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-primary to-blue-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl hover:-translate-y-1 transition-transform">
              <div className="relative z-10">
                <h4 className="font-black text-2xl mb-2">Need advice?</h4>
                <p className="text-sm text-white/90 mb-6 font-medium">Our AI can help you decide if this course matches your exact career goals.</p>
                <button className="bg-white text-primary w-full py-3 rounded-xl font-bold shadow-lg hover:bg-slate-50 transition-colors">Ask StudyPal AI</button>
              </div>
              <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-white/10 !text-9xl pointer-events-none">psychology</span>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}