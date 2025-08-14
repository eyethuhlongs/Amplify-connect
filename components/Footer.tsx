
import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="absolute bottom-0 w-full bg-slate-900/80 border-t border-slate-800 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-4">
                <p className="text-center text-sm text-slate-400">
                    &copy; {new Date().getFullYear()} Amplify Connect. All rights reserved. Connecting Talent with Opportunity.
                </p>
            </div>
        </footer>
    );
};
