import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ toggleSidebar }) => {
    const { language, toggleLanguage } = useLanguage();
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    return (
        <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50 h-16 transition-all">
            <div className="h-full px-4 md:px-6 flex justify-between items-center">
                <div className="flex items-center gap-4">
                    {/* Only show sidebar toggle on mobile and only on home page */}
                    {isHomePage && (
                        <button
                            onClick={toggleSidebar}
                            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    )}

                    <Link to="/" className="flex items-center gap-2 cursor-pointer">
                        <span className="text-2xl">💍</span>
                        <div className="flex flex-col">
                            <h1 className="text-xl font-serif text-wedding-pink-700 font-bold leading-none tracking-tight">
                                Pink Wedding
                            </h1>
                            <span className="text-xs text-gray-500 font-medium tracking-widest text-left">EVENT</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-6 ml-8">
                        <Link
                            to="/exhibition"
                            className={`text-sm font-medium hover:text-wedding-pink-600 transition ${location.pathname === '/exhibition' || location.pathname === '/' ? 'text-wedding-pink-600 font-bold' : 'text-gray-600'}`}
                        >
                            {language === 'ko' ? '박람회' : 'Exhibition'}
                        </Link>
                        <Link
                            to="/tarot"
                            className={`text-sm font-medium hover:text-wedding-pink-600 transition ${location.pathname === '/tarot' ? 'text-wedding-pink-600 font-bold' : 'text-gray-600'}`}
                        >
                            {language === 'ko' ? '연애 타로' : 'Love Tarot'}
                        </Link>
                    </nav>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleLanguage}
                        className="px-3 py-1.5 rounded-full border border-gray-200 text-sm font-medium hover:border-wedding-pink-300 hover:text-wedding-pink-600 transition"
                    >
                        {language === 'ko' ? '🇺🇸 English' : '🇰🇷 한국어'}
                    </button>

                    <a href="#" className="hidden sm:block bg-gray-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition">
                        {language === 'ko' ? '제휴 문의' : 'Partner with Us'}
                    </a>
                </div>
            </div>
            {/* Mobile Navigation (Simple version below header if needed, but for now keep it simple) */}
            <div className="md:hidden flex justify-around py-2 bg-white border-b border-gray-100 text-sm">
                <Link to="/exhibition" className={`p-2 ${location.pathname === '/exhibition' || location.pathname === '/' ? 'text-wedding-pink-600 font-bold' : 'text-gray-600'}`}>
                    {language === 'ko' ? '박람회' : 'Exhibition'}
                </Link>
                <Link to="/tarot" className={`p-2 ${location.pathname === '/tarot' ? 'text-wedding-pink-600 font-bold' : 'text-gray-600'}`}>
                    {language === 'ko' ? '연애 타로' : 'Love Tarot'}
                </Link>
            </div>
        </header>
    );
};

export default Header;
