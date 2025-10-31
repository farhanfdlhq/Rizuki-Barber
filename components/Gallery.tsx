import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-12">
        {children}
    </h2>
);

const Gallery: React.FC = () => {
    return (
        <section id="galeri" className="py-20 md:py-28 bg-white dark:bg-[#1a1a1a] transition-colors duration-300">
            <div className="container mx-auto px-6">
                <SectionTitle>Galeri Kami</SectionTitle>
                <div className="columns-2 md:columns-3 gap-4">
                    {GALLERY_IMAGES.map((src, index) => (
                        <img 
                            key={index} 
                            className="h-auto max-w-full rounded-lg mb-4 transform hover:scale-105 transition-transform duration-300 cursor-pointer shadow-lg" 
                            src={src} 
                            alt={`Gallery image ${index + 1}`} 
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;