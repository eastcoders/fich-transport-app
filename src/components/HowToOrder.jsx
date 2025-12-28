import React from 'react';

const HowToOrder = () => {
    return (
        <section id="cara-pesan" className="py-16 bg-background-light dark:bg-background-dark">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Cara Pesan Mudah</h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    {/* Step 1 */}
                    <div className="relative">
                        <div className="w-16 h-16 mx-auto bg-white dark:bg-surface-dark shadow-md rounded-full flex items-center justify-center mb-4 text-xl font-bold text-primary border-2 border-primary">1</div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Chat WA</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Hubungi kami & infokan barang</p>
                    </div>

                    {/* Step 2 */}
                    <div className="relative">
                        <div className="hidden md:block absolute top-8 -left-1/2 w-full h-0.5 bg-gray-300 dark:bg-gray-700 -z-10"></div>
                        <div className="w-16 h-16 mx-auto bg-white dark:bg-surface-dark shadow-md rounded-full flex items-center justify-center mb-4 text-xl font-bold text-primary border-2 border-primary">2</div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Deal Harga</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Sepakati harga & jadwal</p>
                    </div>

                    {/* Step 3 */}
                    <div className="relative">
                        <div className="hidden md:block absolute top-8 -left-1/2 w-full h-0.5 bg-gray-300 dark:bg-gray-700 -z-10"></div>
                        <div className="w-16 h-16 mx-auto bg-white dark:bg-surface-dark shadow-md rounded-full flex items-center justify-center mb-4 text-xl font-bold text-primary border-2 border-primary">3</div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Penjemputan</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Armada datang tepat waktu</p>
                    </div>

                    {/* Step 4 */}
                    <div className="relative">
                        <div className="hidden md:block absolute top-8 -left-1/2 w-full h-0.5 bg-gray-300 dark:bg-gray-700 -z-10"></div>
                        <div className="w-16 h-16 mx-auto bg-white dark:bg-surface-dark shadow-md rounded-full flex items-center justify-center mb-4 text-xl font-bold text-primary border-2 border-primary">4</div>
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Selesai</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Barang sampai, baru bayar</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowToOrder;
