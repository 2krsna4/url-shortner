import React, { useState } from 'react';

const ShortUrlDisplay = ({ shortUrl }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(shortUrl).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl">
                <h3 className="text-white/80 text-sm font-medium mb-3 uppercase tracking-wider">
                    Your shortened URL
                </h3>
                
                <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl border border-white/20">
                    <div className="flex-1 min-w-0">
                        <a 
                            href={shortUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-purple-300 hover:text-purple-200 transition-colors duration-200 text-lg font-medium break-all"
                        >
                            {shortUrl}
                        </a>
                    </div>
                    
                    <button
                        onClick={handleCopy}
                        className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                            copied 
                                ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/25' 
                                : 'bg-white/20 hover:bg-white/30 text-white border border-white/30'
                        }`}
                    >
                        {copied ? (
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                Copied!
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                                Copy
                            </div>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ShortUrlDisplay;
