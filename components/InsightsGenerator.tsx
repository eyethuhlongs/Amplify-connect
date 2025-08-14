
import React, { useState, useCallback } from 'react';
import { getCareerInsights } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';
import { ArrowPathIcon } from './icons/ArrowPathIcon';

const FormattedResponse: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n').filter(line => line.trim() !== '');

  return (
    <div className="space-y-4 text-slate-300">
      {lines.map((line, index) => {
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-2xl font-bold text-purple-300 mt-4 border-b border-purple-800 pb-2">{line.substring(3)}</h2>;
        }
        if (line.startsWith('* ') || line.startsWith('- ')) {
          return <li key={index} className="ml-5 list-disc text-slate-300">{line.substring(2)}</li>;
        }
        // Basic bold parsing
        const parts = line.split('**');
        return (
          <p key={index}>
            {parts.map((part, i) => 
              i % 2 === 1 ? <strong key={i} className="font-semibold text-white">{part}</strong> : part
            )}
          </p>
        );
      })}
    </div>
  );
};

export const InsightsGenerator: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [insight, setInsight] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const popularPrompts = [
        "How do I promote my new indie-pop single?",
        "What are the best ways to network with record labels?",
        "Create a 3-month social media plan for my rock band.",
        "How can I get my first gig in a new city?",
    ];

    const handleGenerate = useCallback(async (currentPrompt: string) => {
        if (!currentPrompt.trim()) {
            setError('Please enter a question to get started.');
            return;
        }
        setIsLoading(true);
        setError('');
        setInsight('');
        try {
            const result = await getCareerInsights(currentPrompt);
            setInsight(result);
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    return (
        <section className="animate-fade-in">
            <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                    Your Personal <span className="text-purple-400">A&R Scout</span>
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
                    Ask anything about the music industry. Get tailored advice on promotion, networking, gigs, and growing your career.
                </p>
            </div>

            <div className="max-w-3xl mx-auto">
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 shadow-2xl">
                    <div className="flex flex-col space-y-4">
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g., How can I get my music on popular playlists?"
                            className="w-full p-3 bg-slate-900 border border-slate-600 rounded-md text-white placeholder-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 h-28 resize-none"
                            disabled={isLoading}
                        />
                        <button
                            onClick={() => handleGenerate(prompt)}
                            disabled={isLoading}
                            className="flex justify-center items-center w-full bg-purple-600 text-white font-bold py-3 px-4 rounded-md hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-200 shadow-lg"
                        >
                            {isLoading ? (
                                <>
                                    <ArrowPathIcon className="h-5 w-5 mr-2 animate-spin" />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <SparklesIcon className="h-5 w-5 mr-2" />
                                    Get Insights
                                </>
                            )}
                        </button>
                    </div>

                    <div className="mt-4">
                        <p className="text-sm text-slate-400 mr-2 mb-2 text-center">Or try a popular prompt:</p>
                        <div className="flex flex-wrap justify-center gap-2">
                            {popularPrompts.map(p => (
                                <button key={p} onClick={() => { setPrompt(p); handleGenerate(p); }} className="bg-slate-700 text-xs text-slate-300 px-3 py-1 rounded-full hover:bg-slate-600 hover:text-white transition-colors" disabled={isLoading}>
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="mt-6 bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg text-center">
                        {error}
                    </div>
                )}
                
                {isLoading && (
                    <div className="mt-6 text-center">
                        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 animate-pulse">
                            <div className="h-4 bg-slate-700 rounded w-3/4 mb-4 mx-auto"></div>
                            <div className="h-3 bg-slate-700 rounded w-full mb-2"></div>
                            <div className="h-3 bg-slate-700 rounded w-5/6"></div>
                        </div>
                    </div>
                )}


                {insight && !isLoading && (
                    <div className="mt-8 animate-fade-in">
                        <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6">
                           <FormattedResponse text={insight} />
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};
