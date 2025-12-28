import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-surface-light dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 pt-12 pb-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                    <div className="mb-6 md:mb-0 text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                            <span className="material-icons-round text-primary text-2xl">local_shipping</span>
                            <span className="font-bold text-lg text-gray-900 dark:text-white">Fich Transport</span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Solusi angkut barang terbaik di Yogyakarta.</p>
                    </div>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-sm text-gray-500 dark:text-gray-400">
                    © {new Date().getFullYear()} Fich Transport Jogja. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
