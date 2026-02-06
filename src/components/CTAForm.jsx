import React, { useState } from 'react';

const CTAForm = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real CPA scenario, this might post to an API or redirect.
        // simulation:
        setSubmitted(true);
        setTimeout(() => alert("Thank you! A consultant will contact you shortly."), 500);
    };

    return (
        <section id="consult" className="py-20 bg-wedding-pink-50">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
                    <div className="md:w-1/2 p-10 bg-wedding-pink-600 text-white flex flex-col justify-center">
                        <h3 className="text-3xl font-serif font-bold mb-4">Get Your Free Consultation</h3>
                        <p className="mb-6 opacity-90">
                            Fill out the form to receive a personalized wedding plan and exclusive venue offers.
                        </p>
                        <ul className="space-y-3 opacity-90">
                            <li className="flex items-center">✓ Free Budget Analysis</li>
                            <li className="flex items-center">✓ Venue Recommendations</li>
                            <li className="flex items-center">✓ Styling Advice</li>
                        </ul>
                    </div>
                    <div className="md:w-1/2 p-10">
                        {submitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center">
                                <div className="text-5xl mb-4">✨</div>
                                <h4 className="text-2xl font-bold text-gray-800 mb-2">Request Received!</h4>
                                <p className="text-gray-600">We'll be in touch very soon.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-wedding-pink-500 focus:border-transparent outline-none transition"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                    <input
                                        type="tel"
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-wedding-pink-500 focus:border-transparent outline-none transition"
                                        placeholder="010-0000-0000"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Wedding Date (Approx)</label>
                                    <input
                                        type="date"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-wedding-pink-500 focus:border-transparent outline-none transition"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-wedding-pink-600 text-white font-bold py-4 rounded-lg hover:bg-wedding-pink-700 transition shadow-lg mt-2"
                                >
                                    Request Consultation
                                </button>
                                <p className="text-xs text-center text-gray-400 mt-4">
                                    By submitting, you agree to our Terms of Service and Privacy Policy.
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTAForm;
