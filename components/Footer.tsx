import React from 'react';
import { ADDRESS, OPERATING_HOURS, WHATSAPP_NUMBER } from '../constants';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-100 dark:bg-black border-t border-gray-200 dark:border-gray-900 text-gray-600 dark:text-gray-400 transition-colors duration-300">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">RIZUKI BARBER</h3>
                        <p className="max-w-xs mx-auto md:mx-0">Pengalaman cukur premium dengan harga terjangkau di jantung Kota Bogor.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Kontak & Lokasi</h3>
                        <p>Telp/WA: +{WHATSAPP_NUMBER}</p>
                        <p>{OPERATING_HOURS}</p>
                        <p className="mt-2">{ADDRESS}</p>
                    </div>
                </div>
                <div className="text-center text-gray-500 mt-12 border-t border-gray-300 dark:border-gray-800 pt-6">
                    <p>&copy; {new Date().getFullYear()} Rizuki Barber. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;