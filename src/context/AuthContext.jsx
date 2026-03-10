import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);

    // Check local storage on load
    useEffect(() => {
        const status = localStorage.getItem('isLoggedIn') === 'true';
        setIsLoggedIn(status);
    }, []);

    const login = () => {
        localStorage.setItem('isLoggedIn', 'true');
        setIsLoggedIn(true);
        setShowLoginModal(false);
    };

    const logout = () => {
        localStorage.removeItem('isLoggedIn');
        setIsLoggedIn(false);
    };

    const requireAuth = (callback) => {
        if (isLoggedIn) {
            callback();
        } else {
            setShowLoginModal(true);
        }
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, login, logout, requireAuth }}>
            {children}
            
            {/* The Global Login Popup */}
            {showLoginModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-md p-8 relative animate-[fadeIn_0.2s_ease-out]">
                        <button onClick={() => setShowLoginModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 dark:hover:text-white">
                            <span className="material-symbols-outlined">close</span>
                        </button>
                        
                        <div className="text-center mb-8">
                            <div className="size-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <span className="material-symbols-outlined text-3xl">lock</span>
                            </div>
                            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">Unlock AI Features</h2>
                            <p className="text-sm text-slate-500">Sign up to use the Deep AI Recommender, Compare Courses, and save your matches.</p>
                        </div>
                        
                        <button onClick={login} className="w-full bg-primary text-white py-3.5 rounded-xl font-bold shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                            <span className="material-symbols-outlined !text-lg">login</span> Continue as Guest (Demo)
                        </button>
                    </div>
                </div>
            )}
        </AuthContext.Provider>
    );
};