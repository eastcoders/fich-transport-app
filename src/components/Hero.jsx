import React from 'react';
import ChatIcon from './ChatIcon';

const Hero = () => {
    return (
        <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    <div className="text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Buka 24 Jam • Area Jogja & Sekitarnya
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-gray-900 dark:text-white leading-tight">
                            Jasa Angkut Barang <br />
                            <span className="gradient-text">Cepat & Terpercaya</span>
                        </h1>

                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                            Pindahan kos, rumah, kantor, atau kirim barang besar kini lebih mudah. Armada prima, supir berpengalaman, harga transparan tanpa biaya tersembunyi.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <a
                                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition shadow-xl shadow-green-600/30 flex items-center justify-center gap-2 transform hover:-translate-y-1 h-16 w-full sm:w-auto"
                                href="https://wa.me/6285868633322"
                            > <ChatIcon /> Pesan Sekarang
                            </a>
                            <a
                                className="bg-white dark:bg-surface-dark text-gray-800 dark:text-white border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 px-8 py-4 rounded-xl font-medium text-lg transition flex items-center justify-center gap-2 h-16 w-full sm:w-auto hover:border-primary/50"
                                href="#layanan"
                            >
                                Lihat Layanan
                            </a>
                        </div>

                        <div className="mt-8 flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex text-yellow-400">
                                <span className="material-icons-round text-base">star</span>
                                <span className="material-icons-round text-base">star</span>
                                <span className="material-icons-round text-base">star</span>
                                <span className="material-icons-round text-base">star</span>
                                <span className="material-icons-round text-base">star_half</span>
                            </div>
                            <span>4.9/5 dari 375+ Pelanggan Puas</span>
                        </div>
                    </div>

                    <div className="relative lg:h-auto">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-surface-dark transform rotate-2 hover:rotate-0 transition duration-500">
                            <img
                                alt="Truck Pickup Jasa Angkut"
                                className="w-full h-auto object-cover"
                                src="/img/image.png"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                                <p className="text-white font-medium">Siap Melayani Pengiriman Dalam & Luar Kota</p>
                            </div>
                        </div>

                        <div className="absolute -top-6 -right-6 bg-surface-light dark:bg-surface-dark p-4 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 hidden sm:block animate-bounce" style={{ animationDuration: '3s' }}>
                            <div className="flex items-center gap-3">
                                <div className="bg-primary/10 p-2 rounded-lg">
                                    <span className="material-icons-round text-primary">verified</span>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                                    <p className="font-bold text-gray-900 dark:text-white">Ready Jalan</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
