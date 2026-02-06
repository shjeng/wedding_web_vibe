import React from 'react';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-b from-wedding-pink-50 to-white">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-wedding-pink-200 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-wedding-gold rounded-full blur-3xl opacity-20"></div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <h1 className="text-4xl md:text-6xl font-serif text-gray-900 font-bold leading-tight mb-6">
                    Your Dream Wedding, <br />
                    <span className="text-wedding-pink-600">Perfectly Planned</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                    Experience the most romantic day of your life with our exclusive wedding planning services.
                    Tailored for elegance, designed for you.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <a
                        href="#consult"
                        className="px-8 py-4 bg-wedding-pink-600 text-white rounded-full font-bold text-lg shadow-xl hover:bg-wedding-pink-700 transition transform hover:-translate-y-1"
                    >
                        Start Your Journey
                    </a>
                    <a
                        href="#features"
                        className="px-8 py-4 bg-white text-wedding-pink-600 border-2 border-wedding-pink-100 rounded-full font-bold text-lg hover:bg-wedding-pink-50 transition"
                    >
                        Learn More
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
