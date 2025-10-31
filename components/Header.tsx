import React, { useState } from 'react';
import { NAV_LINKS, WHATSAPP_LINK } from '../constants';
import ThemeToggle from './ThemeToggle';

const BarberPoleIcon: React.FC = () => (
    <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h6m-6 4h6m-6 4h6" />
    </svg>
);

const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header id="beranda" className="bg-white/80 dark:bg-black/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg dark:shadow-yellow-500/5">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#beranda" className="flex items-center space-x-3 group">
                    <BarberPoleIcon />
                    <span className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-wider group-hover:text-yellow-500 transition-colors duration-300">
                        RIZUKI BARBER
                    </span>
                </a>

                <nav className="hidden lg:flex items-center space-x-8">
                    {NAV_LINKS.map((link) => (
                        <a key={link.href} href={link.href} className="text-gray-600 dark:text-gray-300 hover:text-yellow-500 transition-colors duration-300 font-medium">
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center space-x-4">
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hidden lg:inline-block bg-yellow-500 text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105">
                        Book Now
                    </a>
                    <ThemeToggle />
                    <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-gray-900 dark:text-white focus:outline-none">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`lg:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-white dark:bg-black`}>
                <nav className="flex flex-col items-center space-y-4 py-4 border-t border-gray-200 dark:border-gray-800">
                    {NAV_LINKS.map((link) => (
                        <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="text-gray-600 dark:text-gray-300 hover:text-yellow-500 transition-colors duration-300 font-medium">
                            {link.label}
                        </a>
                    ))}
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-yellow-500 text-black font-bold py-2 px-6 rounded-full hover:bg-yellow-400 transition-all duration-300 w-1/2 text-center mt-2">
                        Book Now
                    </a>
                </nav>
            </div>
        </header>
    );
};

export default Header;