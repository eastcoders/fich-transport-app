import React from 'react';
import ChatIcon from './ChatIcon';

const FloatingWA = () => {
    return (
        <a
            className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg shadow-green-600/40 transition-transform hover:scale-110 flex items-center justify-center group"
            href="https://wa.me/6285868633322"
            target="_blank"
            rel="noreferrer"
        >
            <ChatIcon />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap pl-0 group-hover:pl-2 font-bold">Chat Kami</span>
        </a>
    );
};

export default FloatingWA;
