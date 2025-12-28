import React, { useState } from 'react';
import ChatIcon from './ChatIcon';
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <span className="material-icons-round text-primary text-3xl">local_shipping</span>
                        <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">
                            Fich<span className="text-primary">Transport</span>
                        </span>
                    </div>

                    <div className="hidden md:flex space-x-8 items-center">
                        <a className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-medium transition" href="#layanan">Layanan</a>
                        <a className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-medium transition" href="#harga">Harga</a>
                        <a className="text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-medium transition" href="#cara-pesan">Cara Pesan</a>
                        <a
                            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-full font-medium transition flex items-center gap-2 shadow-lg shadow-green-600/20"
                            href="https://wa.me/6285868633322"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <ChatIcon />
                            WhatsApp
                        </a>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            className="text-gray-500 hover:text-gray-900 dark:hover:text-white focus:outline-none p-2 rounded-md"
                            type="button"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            <span className="material-icons-round text-2xl">{isOpen ? 'close' : 'menu'}</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-surface-light dark:bg-surface-dark border-b border-gray-200 dark:border-gray-700 px-4 pt-2 pb-4 shadow-lg">
                    <div className="flex flex-col space-y-3">
                        <a className="text-gray-600 dark:text-gray-300 hover:text-primary font-medium block py-2" href="#layanan" onClick={() => setIsOpen(false)}>Layanan</a>
                        <a className="text-gray-600 dark:text-gray-300 hover:text-primary font-medium block py-2" href="#harga" onClick={() => setIsOpen(false)}>Harga</a>
                        <a className="text-gray-600 dark:text-gray-300 hover:text-primary font-medium block py-2" href="#cara-pesan" onClick={() => setIsOpen(false)}>Cara Pesan</a>
                        <a
                            className="bg-green-600 text-white px-5 py-2.5 rounded-lg font-medium text-center shadow-lg shadow-green-600/20"
                            href="https://wa.me/6285868633322"
                        >
                            WhatsApp
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
