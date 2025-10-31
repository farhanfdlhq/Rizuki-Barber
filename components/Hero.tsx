import React from 'react';
import { WHATSAPP_LINK } from '../constants';

const Hero: React.FC = () => {
    return (
        <section className="h-[calc(100vh-80px)] min-h-[600px] flex items-center justify-center text-center bg-gray-50 dark:bg-black transition-colors duration-300">
            <div className="container mx-auto px-6">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-4 text-gray-900 dark:text-white">
                    Gaya Modern, <span className="text-yellow-500">Potongan Presisi</span>
                </h1>
                <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-600 dark:text-gray-200 mb-8">
                    Alami pengalaman cukur terbaik di Bogor. Kami memberikan lebih dari sekadar potongan rambut, kami menciptakan gaya.
                </p>
                <a 
                    href={WHATSAPP_LINK} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="bg-yellow-500 text-black font-bold py-4 px-10 rounded-full text-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 inline-block"
                >
                    Booking Sekarang
                </a>
            </div>
        </section>
    );
};

export default Hero;