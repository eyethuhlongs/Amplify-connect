
import React from 'react';
import type { Venue } from '../types';
import { MapPinIcon } from './icons/MapPinIcon';
import { UsersIcon } from './icons/UsersIcon';

interface VenueCardProps {
    venue: Venue;
}

export const VenueCard: React.FC<VenueCardProps> = ({ venue }) => {
    return (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:shadow-teal-500/20 hover:-translate-y-1 hover:border-teal-500">
            <img className="w-full h-48 object-cover" src={venue.imageUrl} alt={venue.name} />
            <div className="p-5">
                <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-white tracking-tight">{venue.name}</h3>
                    <span className="bg-teal-500/20 text-teal-300 text-xs font-semibold px-2.5 py-0.5 rounded-full">{venue.type}</span>
                </div>
                <div className="mt-2 flex items-center space-x-3 text-sm text-slate-400">
                   <div className="flex items-center">
                        <MapPinIcon className="h-4 w-4 mr-1.5 text-teal-400" />
                        <span>{venue.location}</span>
                   </div>
                   {venue.capacity > 0 && (
                     <div className="flex items-center">
                        <UsersIcon className="h-4 w-4 mr-1.5 text-teal-400" />
                        <span>{venue.capacity} Capacity</span>
                    </div>
                   )}
                </div>
                <p className="mt-3 text-slate-300 text-sm leading-relaxed">{venue.description}</p>
            </div>
             <div className="px-5 pb-5">
                <button className="w-full bg-slate-700 text-slate-200 font-semibold py-2 px-4 rounded-md hover:bg-teal-600 hover:text-white transition-colors duration-200">
                    Learn More
                </button>
            </div>
        </div>
    );
};
