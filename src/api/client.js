const BASE_URL = 'http://localhost:5000'; 

export const api = {
    semanticSearch: async (query) => {
        try {
            // Changed from `${BASE_URL}/api/semantic-search` to `${BASE_URL}/semantic-search`
            const response = await fetch(`${BASE_URL}/semantic-search`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query })
            });
            
            if (!response.ok) throw new Error('Semantic search failed');
            return await response.json(); 
        } catch (error) {
            console.error("API Error:", error);
            return []; 
        }
    },

    aiRecommend: async (interests, level, maxBudget) => {
        try {
            // Changed from `${BASE_URL}/api/recommend` to `${BASE_URL}/recommend`
            const response = await fetch(`${BASE_URL}/recommend`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    interests: interests.split(',').map(i => i.trim()), 
                    level: level || "Undergraduate",
                    maxBudget: maxBudget || 2000000 
                })
            });
            
            if (!response.ok) throw new Error('AI Recommend failed');
            return await response.json(); 
        } catch (error) {
            console.error("API Error:", error);
            return []; 
        }
    },

    getAllCourses: async () => {
        try {
            // This connects to the /courses route in your server.js
            const response = await fetch(`${BASE_URL}/courses`);
            if (!response.ok) throw new Error('Failed to fetch courses');
            return await response.json();
        } catch (error) {
            console.error("API Error:", error);
            return [];
        }
    }
};