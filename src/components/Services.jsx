import React from 'react';

const Services = () => {
    return (
        <section id="layanan" className="py-16 bg-white dark:bg-surface-dark">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Apa yang Bisa Kami Bantu?</h2>
                    <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">Kami menyediakan berbagai layanan angkutan barang dengan armada pickup yang terawat dan siap jalan.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="bg-background-light dark:bg-background-dark p-8 rounded-2xl hover:shadow-xl transition duration-300 border border-transparent hover:border-primary/20 group">
                        <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
                            <span className="material-icons-round text-blue-600 dark:text-blue-400 text-3xl">home_work</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Pindahan Kos & Rumah</h3>
                        <p className="text-gray-600 dark:text-gray-400">Jasa angkut barang-barang pindahan kos, kontrakan, atau rumah dengan aman sampai tujuan.</p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-background-light dark:bg-background-dark p-8 rounded-2xl hover:shadow-xl transition duration-300 border border-transparent hover:border-primary/20 group">
                        <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
                            <span className="material-icons-round text-green-600 dark:text-green-400 text-3xl">inventory_2</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Kirim Barang & Paket</h3>
                        <p className="text-gray-600 dark:text-gray-400">Pengiriman barang dagangan, furnitur, eletronik, atau paket besar lainnya dalam dan luar kota.</p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-background-light dark:bg-background-dark p-8 rounded-2xl hover:shadow-xl transition duration-300 border border-transparent hover:border-primary/20 group">
                        <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
                            <span className="material-icons-round text-secondary text-3xl">event_available</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Sewa Harian / Event</h3>
                        <p className="text-gray-600 dark:text-gray-400">Butuh mobil pickup untuk keperluan event atau proyek harian? Kami siap sedia.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
