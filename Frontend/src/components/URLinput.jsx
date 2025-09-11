import React, { useState } from 'react';

const UrlInput = ({ onSubmit, isLoading }) => {
    const [url, setUrl] = useState('');  //states for containing url
 
    const handleClick = () => {
        if (url.trim() && !isLoading) {
            onSubmit(url);
            setUrl('');
        }
    };

    return (
        <div className="space-y-6 mb-8">
            <div className="relative">
                <input
                    type="url"
                    placeholder="Paste your long URL here..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300 text-lg"
                    disabled={isLoading}
                />
            </div>
            
            <button
                type="button"
                disabled={!url.trim() || isLoading}
                onClick={handleClick}
                className="w-full py-4 px-8 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold rounded-2xl transition-all duration-300 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-purple-500/25 text-lg"
            >
                {isLoading ? (
                    <div className="flex items-center justify-center gap-3">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Shortening...
                    </div>
                ) : (
                    'Shorten URL'
                )}
            </button>
        </div>
    );
}

export default UrlInput;
