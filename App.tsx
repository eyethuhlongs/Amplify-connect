
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { InsightsGenerator } from './components/InsightsGenerator';
import { ArtistList } from './components/ArtistList';
import { VenueList } from './components/VenueList';
import { ViewType } from './types';

const App: React.FC = () => {
    const [activeView, setActiveView] = useState<ViewType>('insights');

    const renderContent = useCallback(() => {
        switch (activeView) {
            case 'artists':
                return <ArtistList />;
            case 'venues':
                return <VenueList />;
            case 'insights':
            default:
                return <InsightsGenerator />;
        }
    }, [activeView]);

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 font-sans antialiased">
            <div className="relative min-h-screen">
                <div className="absolute top-0 left-0 w-full h-full bg-grid-slate-700/[0.2] [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)]"></div>
                <div className="relative z-10">
                    <Header activeView={activeView} setActiveView={setActiveView} />
                    <main className="container mx-auto px-4 py-8 md:py-12">
                        {renderContent()}
                    </main>
                    <div className="h-24"></div> {/* Spacer for footer */}
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default App;
