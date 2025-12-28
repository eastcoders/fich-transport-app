import React from 'react';

const Pricing = () => {
    return (
        <section id="harga" className="py-16 bg-white dark:bg-surface-dark relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-primary/5 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-secondary/5 blur-3xl"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Mengapa Memilih Fich Transport?</h2>
                    <p className="text-gray-600 dark:text-gray-300">Kami mengutamakan kepuasan pelanggan dengan pelayanan yang jujur dan transparan.</p>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center p-4 bg-background-light dark:bg-background-dark rounded-xl border-l-4 border-primary shadow-sm">
                        <div className="flex-shrink-0 mr-4">
                            <span className="material-icons-round text-green-500 text-2xl">price_check</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-white">Harga Nego & Transparan</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Biaya disepakati di awal. Tidak ada biaya dadakan saat barang sampai.</p>
                        </div>
                    </div>

                    <div className="flex items-center p-4 bg-background-light dark:bg-background-dark rounded-xl border-l-4 border-secondary shadow-sm">
                        <div className="flex-shrink-0 mr-4">
                            <span className="material-icons-round text-secondary text-2xl">speed</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-white">Respon Cepat</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Admin standby 24 jam. Chat WhatsApp langsung dibalas.</p>
                        </div>
                    </div>

                    <div className="flex items-center p-4 bg-background-light dark:bg-background-dark rounded-xl border-l-4 border-primary shadow-sm">
                        <div className="flex-shrink-0 mr-4">
                            <span className="material-icons-round text-blue-500 text-2xl">handshake</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900 dark:text-white">Supir & Helper Ramah</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Tim kami berpengalaman menata barang agar aman dan efisien.</p>
                        </div>
                    </div>
                </div>

                <div className="mt-12 text-center p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl border border-primary/20">
                    <p className="text-lg font-medium text-gray-900 dark:text-white mb-4">Ingin tahu estimasi harga?</p>
                    <a
                        className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-teal-700 text-white font-bold py-3 px-8 rounded-full transition shadow-lg"
                        href="https://wa.me/6285868633322?text=Halo%20Fich%20Transport,%20saya%20mau%20tanya%20harga%20angkut%20barang..."
                        target="_blank"
                        rel="noreferrer"
                    >
                        <span className="material-icons-round">calculate</span> Cek Ongkir via WhatsApp
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
