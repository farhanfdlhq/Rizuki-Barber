import React from 'react';
import { TESTIMONIALS } from '../constants';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-12">
        {children}
    </h2>
);

const Testimonials: React.FC = () => {
    return (
        <section id="testimoni" className="py-20 md:py-28 bg-gray-50 dark:bg-[#111111] transition-colors duration-300">
            <div className="container mx-auto px-6">
                <SectionTitle>Kata Pelanggan</SectionTitle>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((testimonial, index) => (
                        <div key={index} className="bg-white dark:bg-black p-8 rounded-lg border border-gray-200 dark:border-gray-800 flex flex-col items-center text-center transform hover:border-yellow-500 transition-colors duration-300 shadow-lg">
                            <p className="text-gray-600 dark:text-gray-400 italic mb-6">"{testimonial.quote}"</p>
                            <div className="w-12 h-1 bg-yellow-500 rounded-full mb-4"></div>
                            <h4 className="font-bold text-gray-900 dark:text-white">{testimonial.author}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;