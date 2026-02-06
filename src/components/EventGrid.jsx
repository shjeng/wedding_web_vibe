import React, { useState } from 'react';
import EventCard from './EventCard';
import { events as allEvents } from '../data/events';
import { useLanguage } from '../contexts/LanguageContext';

const EventGrid = ({ selectedRegion }) => {
    const { language } = useLanguage();

    const filteredEvents = selectedRegion === 'all'
        ? allEvents
        : allEvents.filter(event => event.region === selectedRegion);

    return (
        <div className="p-6 md:p-10">
            <div className="mb-8">
                <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">
                    {selectedRegion === 'all'
                        ? (language === 'ko' ? '전체 웨딩 이벤트' : 'All Wedding Events')
                        : (language === 'ko' ? `${selectedRegion} 웨딩 이벤트` : `${selectedRegion} Wedding Events`)
                    }
                </h1>
                <p className="text-gray-500">
                    {language === 'ko'
                        ? `총 ${filteredEvents.length}개의 특별한 혜택을 확인하세요.`
                        : `Discover ${filteredEvents.length} exclusive offers.`}
                </p>
            </div>

            {filteredEvents.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredEvents.map(event => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="text-6xl mb-4">😢</div>
                    <h3 className="text-xl font-bold text-gray-500">
                        {language === 'ko' ? '해당 지역에 등록된 이벤트가 없습니다.' : 'No events found in this region.'}
                    </h3>
                </div>
            )}
        </div>
    );
};

export default EventGrid;
