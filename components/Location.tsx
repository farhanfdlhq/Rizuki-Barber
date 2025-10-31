import React from 'react';
import { ADDRESS, GOOGLE_MAPS_LINK, OPERATING_HOURS } from '../constants';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-12">
        {children}
    </h2>
);

const Location: React.FC = () => {
    const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

    return (
        <section id="lokasi" className="py-20 md:py-28 bg-white dark:bg-[#1a1a1a] transition-colors duration-300">
            <div className="container mx-auto px-6">
                <SectionTitle>Kunjungi Kami</SectionTitle>
                <div className="flex flex-col lg:flex-row gap-10 items-center">
                    <div className="w-full lg:w-1/2 h-80 lg:h-96 rounded-lg overflow-hidden border-2 border-yellow-500">
                        <iframe
                            src={mapEmbedUrl}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Rizuki Barber Location"
                            className="dark:grayscale dark:invert"
                        ></iframe>
                    </div>
                    <div className="w-full lg:w-1/2 text-center lg:text-left">
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Alamat Kami</h3>
                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">{ADDRESS}</p>
                        
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Jam Operasional</h3>
                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">{OPERATING_HOURS}</p>

                        <a 
                            href={GOOGLE_MAPS_LINK} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="bg-yellow-500 text-black font-bold py-3 px-8 rounded-full text-md hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 inline-block"
                        >
                            Lihat di Google Maps
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Location;