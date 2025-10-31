import React from 'react';
import { PRICES, WHATSAPP_LINK } from '../constants';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-12">
        {children}
    </h2>
);

const Pricing: React.FC = () => {
    return (
        <section id="harga" className="py-20 md:py-28 bg-gray-50 dark:bg-[#111111] transition-colors duration-300">
            <div className="container mx-auto px-6">
                <SectionTitle>Daftar Harga</SectionTitle>
                <div className="max-w-2xl mx-auto bg-white dark:bg-black p-8 rounded-lg border border-gray-200 dark:border-gray-800 shadow-2xl dark:shadow-yellow-500/10">
                    <ul className="divide-y divide-gray-200 dark:divide-gray-800">
                        {PRICES.map((item, index) => (
                            <li key={index} className="flex justify-between items-center py-5">
                                <span className="text-lg text-gray-700 dark:text-gray-300">{item.service}</span>
                                <span className="text-xl font-bold text-yellow-500">{item.price}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="text-center mt-8">
                         <a 
                            href={WHATSAPP_LINK} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="bg-yellow-500 text-black font-bold py-3 px-8 rounded-full text-md hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 inline-block"
                        >
                            Pesan Layanan
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;