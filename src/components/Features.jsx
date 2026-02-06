import React from 'react';

const FeatureCard = ({ title, description, icon }) => (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-wedding-pink-100 hover:shadow-xl transition-shadow duration-300">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold font-serif text-gray-800 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
);

const Features = () => {
    const features = [
        {
            title: "Exclusive Venues",
            description: "Access to the most romantic and hidden gems for your ceremony that you won't find anywhere else.",
            icon: "🏰"
        },
        {
            title: "Premium Styling",
            description: "Work with top-tier makeup artists and stylists to achieve your perfect wedding day look.",
            icon: "💄"
        },
        {
            title: "Budget Management",
            description: "Smart allocation of your budget to ensure maximum elegance without breaking the bank.",
            icon: "💎"
        }
    ];

    return (
        <section id="features" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Why Choose Pink Wedding?</h2>
                    <p className="text-gray-500">We take care of every detail so you can enjoy your moment.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard key={index} {...feature} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
