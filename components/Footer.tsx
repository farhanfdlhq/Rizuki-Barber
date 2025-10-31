
import React from 'react';
import { ADDRESS, OPERATING_HOURS, WHATSAPP_NUMBER, SOCIAL_LINKS } from '../constants';

const InstagramIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

const TikTokIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L12 21V9a3 3 0 0 1 3-3h5"></path><path d="M11 5V3a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v2"></path></svg>
);

const FacebookIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const Footer: React.FC = () => {
    return (
        <footer className="bg-black border-t border-gray-900 text-gray-400">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">RIZUKI BARBER</h3>
                        <p className="max-w-xs mx-auto md:mx-0">Pengalaman cukur premium dengan harga terjangkau di jantung Kota Bogor.</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">Kontak & Lokasi</h3>
                        <p>Telp/WA: +{WHATSAPP_NUMBER}</p>
                        <p>{OPERATING_HOURS}</p>
                        <p className="mt-2">{ADDRESS}</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white mb-4">Ikuti Kami</h3>
                        <div className="flex justify-center md:justify-start space-x-6">
                            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-500 transition-colors duration-300">
                                <InstagramIcon />
                            </a>
                            <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-500 transition-colors duration-300">
                                <TikTokIcon />
                            </a>
                            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-500 transition-colors duration-300">
                                <FacebookIcon />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="text-center text-gray-500 mt-12 border-t border-gray-800 pt-6">
                    <p>&copy; {new Date().getFullYear()} Rizuki Barber. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
