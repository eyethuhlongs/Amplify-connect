
import React from 'react';
import type { ViewType } from '../types';
import { LogoIcon } from './icons/LogoIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { MicrophoneIcon } from './icons/MicrophoneIcon';
import { BuildingOfficeIcon } from './icons/BuildingOfficeIcon';

interface HeaderProps {
    activeView: ViewType;
    setActiveView: (view: ViewType) => void;
}

const NavItem: React.FC<{
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
    const baseClasses = "flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ease-in-out";
    const activeClasses = "bg-purple-600 text-white shadow-lg";
    const inactiveClasses = "text-slate-300 hover:bg-slate-700 hover:text-white";

    return (
        <button onClick={onClick} className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}>
            {icon}
            <span>{label}</span>
        </button>
    );
};

export const Header: React.FC<HeaderProps> = ({ activeView, setActiveView }) => {
    return (
        <header className="sticky top-0 z-20 bg-slate-900/70 backdrop-blur-lg border-b border-slate-700/50">
            <nav className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-3">
                         <LogoIcon className="h-8 w-8 text-purple-500" />
                        <span className="text-xl font-bold text-white tracking-tight">Amplify Connect</span>
                    </div>
                    <div className="flex items-center space-x-2 md:space-x-4">
                        <NavItem
                            label="Insights"
                            icon={<SparklesIcon className="h-5 w-5" />}
                            isActive={activeView === 'insights'}
                            onClick={() => setActiveView('insights')}
                        />
                        <NavItem
                            label="Artists"
                            icon={<MicrophoneIcon className="h-5 w-5" />}
                            isActive={activeView === 'artists'}
                            onClick={() => setActiveView('artists')}
                        />
                         <NavItem
                            label="Venues"
                            icon={<BuildingOfficeIcon className="h-5 w-5" />}
                            isActive={activeView === 'venues'}
                            onClick={() => setActiveView('venues')}
                        />
                    </div>
                </div>
            </nav>
        </header>
    );
};
