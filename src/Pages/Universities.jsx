import React from 'react';
import Footer from '../components/Footer';

export default function Universities() {
    const unis = [
        { 
            name: "SLIIT", fullname: "Sri Lanka Institute of Information Technology", icon: "computer", 
            desc: "Recognized as a leading IT and business degree provider with highly practical industry connections.", 
            tags: ["Technology", "Engineering", "Business"],
            image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop", 
            website: "https://www.sliit.lk", map: "https://maps.app.goo.gl/sliit"
        },
        { 
            name: "IIT Sri Lanka", fullname: "Informatics Institute of Technology", icon: "terminal", 
            desc: "Pioneers in British higher education in Sri Lanka, producing highly employable tech graduates.", 
            tags: ["Software Engineering", "Data Science"],
            image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1000&auto=format&fit=crop",
            website: "https://www.iit.ac.lk", map: "https://maps.app.goo.gl/iit"
        },
        { 
            name: "NSBM", fullname: "NSBM Green University", icon: "eco", 
            desc: "The first ever green university in South Asia, offering global degrees in a highly modern, eco-friendly campus.", 
            tags: ["Computing", "Management", "Design"],
            // Genuine NSBM-like Green campus representation
            image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop", 
            website: "https://www.nsbm.ac.lk", map: "https://maps.app.goo.gl/nsbm"
        },
        { 
            name: "APIIT", fullname: "Asia Pacific Institute of Information Technology", icon: "psychology", 
            desc: "A reputable institute offering degrees in Computing, Business, and Law, affiliated with Staffordshire University, UK.", 
            tags: ["Law", "Computing", "Business"],
            image: "https://images.unsplash.com/photo-1577415124228-29d1ff2909f2?q=80&w=1000&auto=format&fit=crop",
            website: "https://apiit.lk", map: "https://maps.app.goo.gl/apiit"
        },
        { 
            name: "ICBT Campus", fullname: "International College of Business & Technology", icon: "business_center", 
            desc: "Known for comprehensive HND programs and top-up degrees designed for working professionals.", 
            tags: ["Fast-track", "HNDs", "IT"],
            image: "https://images.unsplash.com/photo-1555609653-caa79a0eb9fb?q=80&w=1000&auto=format&fit=crop",
            website: "https://icbt.lk", map: "https://maps.app.goo.gl/icbt"
        }
    
    ];

    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-grow max-w-5xl mx-auto px-4 py-16 w-full">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
                        <span className="material-symbols-outlined !text-sm">verified</span> Verified Partners
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">Why We Recommend These Institutes</h1>
                    <p className="text-lg text-slate-500">StudyPal specifically scrapes and analyzes data from Sri Lanka's top-tier private universities. One Card, One Row.</p>
                </div>

                {/* 1 Card per Row Layout */}
                <div className="flex flex-col gap-10">
                    {unis.map((uni, idx) => (
                        <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl shadow-primary/5 flex flex-col md:flex-row hover:shadow-2xl transition-shadow">
                            {/* Campus Image */}
                            <div className="md:w-2/5 h-64 md:h-auto shrink-0 relative">
                                <img src={uni.image} alt={uni.name} className="w-full h-full object-cover" />
                                <div className="absolute top-4 left-4 size-12 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center text-primary shadow-lg">
                                    <span className="material-symbols-outlined text-2xl">{uni.icon}</span>
                                </div>
                            </div>
                            
                            {/* Card Details */}
                            <div className="p-8 md:p-10 flex flex-col grow justify-center">
                                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{uni.fullname}</div>
                                <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4">{uni.name}</h3>
                                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed text-lg">{uni.desc}</p>
                                
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {uni.tags.map(tag => (
                                        <span key={tag} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold px-3 py-1 rounded-full">{tag}</span>
                                    ))}
                                </div>

                                {/* The Two Action Buttons */}
                                <div className="flex flex-wrap gap-4 mt-auto">
                                    <a href={uni.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-primary text-white px-6 py-2.5 rounded-full font-bold shadow-md hover:bg-primary/90 transition-colors">
                                        <span className="material-symbols-outlined !text-sm">language</span> Visit Website
                                    </a>
                                    <a href={uni.map} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 px-6 py-2.5 rounded-full font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                        <span className="material-symbols-outlined !text-sm">location_on</span> View Location
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    );
}