import React, { useState, useRef, useEffect } from 'react';

export default function FloatingChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([
        { text: "Hi! I'm your StudyPal AI powered by Groq. Ask me anything about university admissions or courses in Sri Lanka!", sender: 'bot' }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    // Replace handleSend inside FloatingChat.jsx:

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = input;
        setMessages(prev => [...prev, { text: userMessage, sender: 'user' }]);
        setInput('');
        setIsTyping(true);

        try {
            // Call the new real AI endpoint on your Node server!
            const response = await fetch('http://localhost:5000/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMessage })
            });
            const data = await response.json();
            
            setMessages(prev => [...prev, { text: data.reply || data.error, sender: 'bot' }]);
        } catch (error) {
            setMessages(prev => [...prev, { text: "Connection error. Please check if the backend is running.", sender: 'bot' }]);
        } finally {
            setIsTyping(false);
        }
    };

    
    return (
        <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[90]">
            {/* Chat Window - Highly mobile responsive */}
            {isOpen && (
                <div className="mb-4 w-[calc(100vw-2rem)] sm:w-96 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col h-[60vh] sm:h-[450px] animate-[fadeIn_0.2s_ease-out]">
                    <div className="bg-primary p-4 flex justify-between items-center text-white shrink-0">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined">smart_toy</span>
                            <span className="font-bold text-sm md:text-base">StudyPal Assistant</span>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors">
                            <span className="material-symbols-outlined block text-lg">close</span>
                        </button>
                    </div>
                    
                    <div className="flex-grow p-4 bg-slate-50 dark:bg-slate-800/50 overflow-y-auto space-y-4">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex gap-2 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                                {msg.sender === 'bot' && (
                                    <div className="size-8 rounded-full bg-primary flex items-center justify-center text-white shrink-0"><span className="material-symbols-outlined !text-[14px]">smart_toy</span></div>
                                )}
                                <div className={`p-3 rounded-2xl text-sm shadow-sm border max-w-[80%] ${msg.sender === 'user' ? 'bg-primary text-white rounded-tr-none border-primary' : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-tl-none border-slate-100 dark:border-slate-600'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        
                        {isTyping && (
                             <div className="flex gap-2">
                                <div className="size-8 rounded-full bg-primary flex items-center justify-center text-white shrink-0"><span className="material-symbols-outlined !text-[14px]">smart_toy</span></div>
                                <div className="bg-white dark:bg-slate-700 p-3 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 dark:border-slate-600 flex items-center gap-1">
                                    <span className="size-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                                    <span className="size-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                    <span className="size-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                                </div>
                             </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <form onSubmit={handleSend} className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0">
                        <div className="relative">
                            <input 
                                type="text" 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type your question..." 
                                className="w-full bg-slate-100 dark:bg-slate-800 rounded-full py-2.5 pl-4 pr-12 text-sm outline-none border border-transparent focus:border-primary/50 text-slate-900 dark:text-white" 
                            />
                            <button type="submit" disabled={!input.trim() || isTyping} className="absolute right-1 top-1/2 -translate-y-1/2 size-8 bg-primary text-white rounded-full flex items-center justify-center hover:opacity-90 disabled:opacity-50 transition-opacity">
                                <span className="material-symbols-outlined !text-sm">send</span>
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <button onClick={() => setIsOpen(!isOpen)} className="size-12 md:size-14 bg-primary text-white rounded-full shadow-xl shadow-primary/30 flex items-center justify-center hover:scale-110 transition-transform relative ml-auto z-50">
                <span className="material-symbols-outlined absolute transition-all duration-300">{isOpen ? 'keyboard_arrow_down' : 'forum'}</span>
            </button>
        </div>
    );
}