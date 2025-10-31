
import React from 'react';
import { SERVICES } from '../constants';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-4xl md:text-5xl font-extrabold text-center text-white mb-12">
        {children}
    </h2>
);

const Services: React.FC = () => {
    return (
        <section id="layanan" className="py-20 md:py-28 bg-[#1a1a1a]">
            <div className="container mx-auto px-6">
                <SectionTitle>Layanan Kami</SectionTitle>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {SERVICES.map((service, index) => (
                        <div key={index} className="bg-black rounded-lg overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300 shadow-lg shadow-yellow-500/10">
                            <img src={service.image} alt={service.name} className="w-full h-48 object-cover group-hover:opacity-80 transition-opacity duration-300"/>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-yellow-500 mb-2">{service.name}</h3>
                                <p className="text-gray-400 text-sm">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
