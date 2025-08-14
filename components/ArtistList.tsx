
import React from 'react';
import { ARTISTS } from '../constants';
import { ArtistCard } from './ArtistCard';

export const ArtistList: React.FC = () => {
    return (
        <section className="animate-fade-in">
            <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                    Discover <span className="text-purple-400">Emerging Artists</span>
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
                    Explore a curated list of talented artists looking for their next big break.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {ARTISTS.map(artist => (
                    <ArtistCard key={artist.id} artist={artist} />
                ))}
            </div>
        </section>
    );
}
