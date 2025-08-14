
import React from 'react';
import { VENUES } from '../constants';
import { VenueCard } from './VenueCard';

export const VenueList: React.FC = () => {
    return (
        <section className="animate-fade-in">
            <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                    Find Your <span className="text-teal-400">Next Opportunity</span>
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
                    Connect with venues, lounges, and record labels ready to showcase new talent.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {VENUES.map(venue => (
                    <VenueCard key={venue.id} venue={venue} />
                ))}
            </div>
        </section>
    );
}
