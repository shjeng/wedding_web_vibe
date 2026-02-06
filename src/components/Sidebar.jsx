import React from 'react';
import { regions } from '../data/events';
import { useLanguage } from '../contexts/LanguageContext';

const Sidebar = ({ selectedRegion, onSelectRegion, isOpen, setIsOpen }) => {
    const { language } = useLanguage();

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside
                className={`
          fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white border-r border-wedding-pink-100 
          transform transition-transform duration-300 ease-in-out z-40 overflow-y-auto
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0
        `}
            >
                <div className="p-6">
                    <h2 className="text-xl font-serif font-bold text-wedding-pink-700 mb-6">
                        {language === 'ko' ? '지역 선택' : 'Regions'}
                    </h2>
                    <nav className="space-y-2">
                        {regions.map((region) => (
                            <button
                                key={region.id}
                                onClick={() => {
                                    onSelectRegion(region.id);
                                    // Close sidebar on mobile after selection
                                    if (window.innerWidth < 768) setIsOpen(false);
                                }}
                                className={`
                  w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 flex items-center justify-between
                  ${selectedRegion === region.id
                                        ? 'bg-wedding-pink-50 text-wedding-pink-600 font-bold shadow-sm'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-wedding-pink-500'}
                `}
                            >
                                <span>{region.label[language]}</span>
                                {selectedRegion === region.id && (
                                    <span className="text-wedding-pink-400">♥</span>
                                )}
                            </button>
                        ))}
                    </nav>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
