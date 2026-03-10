import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './Pages/Home';
import CourseDetails from './Pages/CourseDetails';
import Compare from './Pages/Compare';
import AllCourses from './Pages/AllCourses';
import Universities from './Pages/Universities';
import FloatingChat from './components/FloatingChat';

export default function App() {
  return (
    <AuthProvider>
    <Router>
      <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display transition-colors duration-300 min-h-screen flex flex-col">
        <Navbar />
        
        {/* The Routes determine which page component to show based on the URL */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/course/:id" element={<CourseDetails />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<AllCourses />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/course/:id" element={<CourseDetails />} />
          <Route path="/compare" element={<Compare />} />
        </Routes>
        <FloatingChat />
      </div>
    </Router>
    </AuthProvider>
  );
}