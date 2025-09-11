import React, { useState } from 'react';
import './App.css';
import UrlInput from './components/URLinput';
import ShortUrlDisplay from './components/ShortURL';
import axios from 'axios';
import { createShortURLapi } from './api/shortUrlapi';

const App = () => {
    const [shortUrl, setShortUrl] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    console.log(shortUrl);

    const handleUrlSubmit = async (url) => {
        setIsLoading(true);
        try {
            const response = await createShortURLapi(url);
            setShortUrl(response.shortUrl);
        } catch (error) {
            console.error('Error shortening URL:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
            
            <div className="relative w-full max-w-2xl">
                <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-3">
                            URL Shortener
                        </h1>
                        <p className="text-white/70 text-lg">
                            Transform your long URLs into short, shareable links
                        </p>
                    </div>
                    
                    <UrlInput onSubmit={handleUrlSubmit} isLoading={isLoading} />
                    {shortUrl && <ShortUrlDisplay shortUrl={shortUrl} />}                     {/*this is conditonal rendering here : a && b--> return b(if a true), return  nothing if a false */ }

                </div>
            </div>
        </div>
        
    );
};

export default App;