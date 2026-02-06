import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-6 md:mb-0 text-center md:text-left">
                        <h2 className="text-2xl font-serif font-bold text-wedding-pink-400 mb-2">Pink Wedding</h2>
                        <p className="text-gray-400 text-sm">Making your special day unforgettable.</p>
                    </div>
                    <div className="flex space-x-6">
                        <a href="#" className="text-gray-400 hover:text-white transition">Instagram</a>
                        <a href="#" className="text-gray-400 hover:text-white transition">Facebook</a>
                        <a href="#" className="text-gray-400 hover:text-white transition">Twitter</a>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Pink Wedding. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
