import React, { useState } from 'react';
import EventGrid from '../components/EventGrid';
import Sidebar from '../components/Sidebar';

const Exhibition = ({ isSidebarOpen, setIsSidebarOpen }) => {
    const [selectedRegion, setSelectedRegion] = useState('all');

    return (
        <div className="min-h-screen bg-gray-50">
            <Sidebar
                selectedRegion={selectedRegion}
                onSelectRegion={setSelectedRegion}
                isOpen={isSidebarOpen}
                setIsOpen={setIsSidebarOpen}
            />

            <main className="pt-16 md:pl-64 transition-all duration-300">
                <EventGrid selectedRegion={selectedRegion} />
            </main>
        </div>
    );
};

export default Exhibition;
