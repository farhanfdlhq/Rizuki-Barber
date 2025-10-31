import React, { useState } from 'react';
import { WHATSAPP_NUMBER } from '../constants';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h2 className="text-4xl md:text-5xl font-extrabold text-center text-gray-900 dark:text-white mb-12">
        {children}
    </h2>
);

interface FormData {
    name: string;
    phone: string;
    date: string;
    time: string;
    service: 'Dewasa' | 'Anak-anak' | '';
}

const BookingForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        phone: '',
        date: '',
        time: '',
        service: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const { name, phone, date, time, service } = formData;
        if (!name || !phone || !date || !time || !service) {
            alert('Harap isi semua kolom.');
            return;
        }

        const message = `Halo Rizuki Barber, saya mau booking:
Nama: ${name}
No. HP: ${phone}
Tanggal: ${date}
Jam: ${time}
Layanan: ${service}

Terima kasih.`;

        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <section id="booking" className="py-20 md:py-28 bg-gray-50 dark:bg-[#111111] transition-colors duration-300">
            <div className="container mx-auto px-6">
                <SectionTitle>Booking Online</SectionTitle>
                <div className="max-w-2xl mx-auto bg-white dark:bg-black p-8 md:p-10 rounded-lg border border-gray-200 dark:border-gray-800 shadow-2xl dark:shadow-yellow-500/10">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Nama Lengkap</label>
                            <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className="w-full bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-md py-3 px-4 text-gray-900 dark:text-white focus:ring-yellow-500 focus:border-yellow-500" required />
                        </div>
                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Nomor HP (WhatsApp)</label>
                            <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className="w-full bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-md py-3 px-4 text-gray-900 dark:text-white focus:ring-yellow-500 focus:border-yellow-500" required />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="date" className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Tanggal</label>
                                <input type="date" name="date" id="date" value={formData.date} onChange={handleChange} className="w-full bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-md py-3 px-4 text-gray-900 dark:text-white focus:ring-yellow-500 focus:border-yellow-500 dark:color-scheme-dark" required />
                            </div>
                            <div>
                                <label htmlFor="time" className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Jam</label>
                                <input type="time" name="time" id="time" value={formData.time} onChange={handleChange} className="w-full bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-md py-3 px-4 text-gray-900 dark:text-white focus:ring-yellow-500 focus:border-yellow-500 dark:color-scheme-dark" required />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="service" className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Pilihan Cukur</label>
                            <select name="service" id="service" value={formData.service} onChange={handleChange} className="w-full bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-md py-3 px-4 text-gray-900 dark:text-white focus:ring-yellow-500 focus:border-yellow-500" required>
                                <option value="" disabled>Pilih Model...</option>
                                <option value="Dewasa">Dewasa</option>
                                <option value="Anak-anak">Anak-anak</option>
                            </select>
                        </div>
                        <div>
                            <button type="submit" className="w-full bg-yellow-500 text-black font-bold py-4 px-6 rounded-md hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105 mt-4 text-lg">
                                Konfirmasi Booking via WhatsApp
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default BookingForm;