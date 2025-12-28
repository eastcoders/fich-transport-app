import React from 'react';

const Location = () => {
    return (
        <section className="py-16 bg-gray-50 dark:bg-background-dark border-t dark:border-gray-800">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row">

                    {/* Contact Details */}
                    <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center">
                        <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Lokasi & Kontak</h2>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <span className="material-icons-round text-primary mt-1">location_on</span>
                                <div>
                                    <p className="font-semibold text-gray-900 dark:text-white">Alamat Kami</p>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Gg. Kruwing No.7a, Gowok, Caturtunggal, Kec. Depok, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55281</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="material-icons-round text-primary mt-1">schedule</span>
                                <div>
                                    <p className="font-semibold text-gray-900 dark:text-white">Jam Operasional</p>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">Buka 24 Jam - Setiap Hari</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="material-icons-round text-primary mt-1">call</span>
                                <div>
                                    <p className="font-semibold text-gray-900 dark:text-white">Telepon / WhatsApp</p>
                                    <a className="text-primary hover:underline text-sm mt-1 block font-mono" href="tel:085868633322">0858-6863-3322</a>
                                </div>
                            </div>
                        </div>
                        <div className="mt-8">
                            <a
                                className="text-primary font-medium hover:text-primary/80 flex items-center gap-2"
                                href="https://maps.app.goo.gl/somelink"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Lihat di Google Maps <span className="material-icons-round text-sm">arrow_forward</span>
                            </a>
                        </div>
                    </div>

                    {/* Map Section */}
                    <div className="md:w-1/2 bg-gray-200 dark:bg-gray-700 relative h-64 md:h-auto min-h-[300px]">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d505961.8593615171!2d109.71260685134655!3d-7.808128433453345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a59e4f1a21aa7%3A0x1c52bc2d2c06d7a6!2sJasa%20angkut%20jogja%20-%20Fich%20Transport!5e0!3m2!1sid!2sid!4v1766928959591!5m2!1sid!2sid"
                            className="w-full h-full border-0"
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Google Maps Location"
                        ></iframe>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Location;
