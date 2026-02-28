/**
 * API Configuration File - 500+ Tools Website
 * Add your API keys and configure endpoints here
 * All APIs listed are FREE and require no signup unless noted
 * 
 * Made with ❤️ by QURBAAN
 */

const API_CONFIG = {
    // IP Address
    ipify: {
        url: 'https://api.ipify.org?format=json',
        method: 'GET',
        noCors: false
    },
    
    // TikTok Video Downloader
    tiktok: {
        url: 'https://tiktok-dl-api.newm73776.workers.dev/?url=',
        method: 'GET',
        noCors: false
    },
    
    // QR Code Generator
    qrCode: {
        url: 'https://api.qrserver.com/v1/create-qr-code/',
        method: 'GET',
        params: { size: '200x200' },
        noCors: false
    },
    
    // Currency Exchange Rates
    currency: {
        url: 'https://open.er-api.com/v6/latest/USD',
        method: 'GET',
        noCors: false
    },
    
    // Country Information
    countries: {
        url: 'https://restcountries.com/v3.1/name/',
        method: 'GET',
        noCors: false
    },
    
    // Weather Information
    weather: {
        url: 'https://wttr.in/{city}?format=j1',
        method: 'GET',
        noCors: true // May need CORS proxy
    },
    
    // Geocoding / Latitude Longitude Finder
    geocode: {
        url: 'https://nominatim.openstreetmap.org/search',
        method: 'GET',
        params: { format: 'json' },
        noCors: false
    },
    
    // US ZIP Code Information
    zipCode: {
        url: 'https://api.zippopotam.us/us/',
        method: 'GET',
        noCors: false
    },
    
    // Dictionary / Word Definitions
    dictionary: {
        url: 'https://api.dictionaryapi.dev/api/v2/entries/en/',
        method: 'GET',
        noCors: false
    },
    
    // Datamuse (Rhymes, Synonyms, Antonyms)
    datamuse: {
        url: 'https://api.datamuse.com/words',
        method: 'GET',
        noCors: false
    },
    
    // Random Quotes
    quotes: {
        url: 'https://api.quotable.io/random',
        method: 'GET',
        noCors: true // May need CORS proxy
    },
    
    // Random Jokes
    jokes: {
        url: 'https://official-joke-api.appspot.com/random_joke',
        method: 'GET',
        noCors: true
    },
    
    // Random Facts
    facts: {
        url: 'https://uselessfacts.jsph.pl/api/v2/facts/random?language=en',
        method: 'GET',
        noCors: false
    },
    
    // Dad Jokes
    dadJokes: {
        url: 'https://icanhazdadjoke.com/',
        method: 'GET',
        headers: { 'Accept': 'application/json' },
        noCors: true
    },
    
    // Chuck Norris Jokes
    chuckNorris: {
        url: 'https://api.chucknorris.io/jokes/random',
        method: 'GET',
        noCors: false
    },
    
    // Advice Generator
    advice: {
        url: 'https://api.adviceslip.com/advice',
        method: 'GET',
        noCors: false
    },
    
    // Bored Activity Finder
    bored: {
        url: 'https://www.boredapi.com/api/activity/',
        method: 'GET',
        noCors: true
    },
    
    // Random Dog Images
    dogImages: {
        url: 'https://dog.ceo/api/breeds/image/random',
        method: 'GET',
        noCors: false
    },
    
    // Cat Facts
    catFacts: {
        url: 'https://catfact.ninja/fact',
        method: 'GET',
        noCors: false
    },
    
    // Random Fox Images
    foxImages: {
        url: 'https://randomfox.ca/floof/',
        method: 'GET',
        noCors: true
    },
    
    // Anime Quotes
    animeQuotes: {
        url: 'https://animechan.xyz/api/random',
        method: 'GET',
        noCors: true
    },
    
    // Trivia Questions
    trivia: {
        url: 'https://opentdb.com/api.php?amount=1',
        method: 'GET',
        noCors: false
    },
    
    // This Day in History
    history: {
        url: 'https://history.muffinlabs.com/date/',
        method: 'GET',
        noCors: true
    },
    
    // Earthquake Data
    earthquakes: {
        url: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson',
        method: 'GET',
        noCors: false
    },
    
    // ISS Location
    iss: {
        url: 'http://api.open-notify.org/iss-now.json',
        method: 'GET',
        noCors: true // HTTP not HTTPS, may need proxy
    },
    
    // Cryptocurrency Prices
    crypto: {
        url: 'https://api.coingecko.com/api/v3/simple/price',
        method: 'GET',
        params: { ids: 'bitcoin,ethereum', vs_currencies: 'usd' },
        noCors: false
    },
    
    // Text Translator (MyMemory - free tier)
    translator: {
        url: 'https://api.mymemory.translated.net/get',
        method: 'GET',
        noCors: false
    },
    
    // Stock Market (Yahoo Finance - may need CORS proxy)
    stocks: {
        url: 'https://query1.finance.yahoo.com/v7/finance/quote',
        method: 'GET',
        noCors: true
    },
    
    // Nutrition Data (Edamam - requires free signup for API key)
    nutrition: {
        url: 'https://api.edamam.com/api/nutrition-data',
        method: 'GET',
        // NOTE: Get your free API key from: https://developer.edamam.com/
        appId: '', // Add your app_id here
        appKey: '', // Add your app_key here
        noCors: false
    }
};

// API Helper Functions
const API = {
    /**
     * Make an API request
     * @param {string} apiName - Name of the API from API_CONFIG
     * @param {Object} options - Additional options
     * @returns {Promise} - Fetch promise
     */
    async request(apiName, options = {}) {
        const config = API_CONFIG[apiName];
        if (!config) {
            throw new Error(`API "${apiName}" not found in configuration`);
        }
        
        let url = config.url;
        
        // Replace URL parameters
        if (options.params) {
            Object.keys(options.params).forEach(key => {
                url = url.replace(`{${key}}`, encodeURIComponent(options.params[key]));
            });
        }
        
        // Build query string for GET requests
        if (config.method === 'GET' && options.query) {
            const queryParams = new URLSearchParams({ ...config.params, ...options.query });
            url += (url.includes('?') ? '&' : '?') + queryParams.toString();
        }
        
        // Add API keys if present
        if (config.appId && config.appKey) {
            const sep = url.includes('?') ? '&' : '?';
            url += `${sep}app_id=${config.appId}&app_key=${config.appKey}`;
        }
        
        const fetchOptions = {
            method: config.method,
            headers: {
                ...config.headers,
                ...options.headers
            }
        };
        
        try {
            // Handle CORS issues with a proxy if needed
            if (config.noCors) {
                // You can set up a CORS proxy or use a public one
                // url = 'https://cors-anywhere.herokuapp.com/' + url;
                console.warn(`API ${apiName} may have CORS restrictions. Consider using a proxy.`);
            }
            
            const response = await fetch(url, fetchOptions);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error(`API ${apiName} error:`, error);
            throw error;
        }
    },
    
    /**
     * Check if API is configured properly
     * @param {string} apiName - Name of the API
     * @returns {boolean}
     */
    isConfigured(apiName) {
        const config = API_CONFIG[apiName];
        if (!config) return false;
        
        // Check if API keys are required and present
        if (config.appId !== undefined && !config.appId) return false;
        if (config.appKey !== undefined && !config.appKey) return false;
        
        return true;
    },
    
    /**
     * Get all available APIs
     * @returns {Object}
     */
    getAll() {
        return API_CONFIG;
    },
    
    /**
     * Update API configuration
     * @param {string} apiName - Name of the API
     * @param {Object} updates - Configuration updates
     */
    update(apiName, updates) {
        if (API_CONFIG[apiName]) {
            API_CONFIG[apiName] = { ...API_CONFIG[apiName], ...updates };
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API_CONFIG, API };
}
