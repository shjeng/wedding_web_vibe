import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const EventCard = ({ event }) => {
    const { language } = useLanguage();

    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-wedding-pink-50 group cursor-pointer hover:-translate-y-1">
            <div className="relative h-48 overflow-hidden">
                <img
                    src={event.image}
                    alt={event.title[language]}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-wedding-pink-600 shadow-sm">
                    {event.regionKr}
                </div>
            </div>
            <div className="p-5">
                <div className="flex gap-2 mb-3">
                    {event.tags.map(tag => (
                        <span key={tag} className="text-xs bg-wedding-pink-50 text-wedding-pink-700 px-2 py-1 rounded-md">
                            #{tag}
                        </span>
                    ))}
                </div>
                <h3 className="text-lg font-bold font-serif text-gray-800 mb-2 line-clamp-1 group-hover:text-wedding-pink-600 transition-colors">
                    {event.title[language]}
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2 min-h-[40px]">
                    {event.description[language]}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <span className="text-xs text-gray-400 font-medium">
                        {event.date}
                    </span>
                    <span className="text-sm font-bold text-wedding-pink-500 group-hover:underline">
                        {language === 'ko' ? '자세히 보기' : 'View Details'} →
                    </span>
                </div>
            </div>
        </div>
    );
};

export default EventCard;
