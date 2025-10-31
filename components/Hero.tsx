
import React from 'react';
import { WHATSAPP_LINK } from '../constants';

const Hero: React.FC = () => {
    return (
        <section className="relative h-[calc(100vh-80px)] min-h-[600px] flex items-center justify-center text-center text-white">
            <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1599351548092-741369363a0a?q=80&w=1920&h=1080&auto=format&fit=crop" 
                    alt="Interior of Rizuki Barber" 
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="relative z-20 container mx-auto px-6">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
                    Gaya Modern, <span className="text-yellow-500">Potongan Presisi</span>
                </h1>
                <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200 mb-8" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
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
