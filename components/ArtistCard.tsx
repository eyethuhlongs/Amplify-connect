
import React from 'react';
import type { Artist } from '../types';
import { MapPinIcon } from './icons/MapPinIcon';
import { MusicNoteIcon } from './icons/MusicNoteIcon';

interface ArtistCardProps {
    artist: Artist;
}

export const ArtistCard: React.FC<ArtistCardProps> = ({ artist }) => {
    return (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:shadow-purple-500/20 hover:-translate-y-1 hover:border-purple-500">
            <img className="w-full h-48 object-cover" src={artist.imageUrl} alt={artist.name} />
            <div className="p-5">
                <h3 className="text-xl font-bold text-white tracking-tight">{artist.name}</h3>
                <div className="mt-2 flex items-center space-x-3 text-sm text-slate-400">
                   <div className="flex items-center">
                        <MusicNoteIcon className="h-4 w-4 mr-1.5 text-purple-400" />
                        <span>{artist.genre}</span>
                   </div>
                    <div className="flex items-center">
                        <MapPinIcon className="h-4 w-4 mr-1.5 text-purple-400" />
                        <span>{artist.location}</span>
                    </div>
                </div>
                <p className="mt-3 text-slate-300 text-sm leading-relaxed">{artist.bio}</p>
            </div>
             <div className="px-5 pb-5">
                <button className="w-full bg-slate-700 text-slate-200 font-semibold py-2 px-4 rounded-md hover:bg-purple-600 hover:text-white transition-colors duration-200">
                    View Profile
                </button>
            </div>
        </div>
    );
};
