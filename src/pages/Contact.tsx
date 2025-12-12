import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Button } from '../components/Button';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Contact = () => {
    const [status, setStatus] = useState<'idle' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('success');
        // Simulate form submission
        setTimeout(() => setStatus('idle'), 3000);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <Helmet>
                <title>Contact Us | BrandName</title>
                <meta name="description" content="Visit our boutiques or contact our concierge service." />
            </Helmet>

            <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-brand-accent text-sm font-bold tracking-[0.2em] uppercase block mb-3">Concierge</span>
                <h1 className="text-5xl font-serif font-medium mb-6 text-slate-900">Contact Us</h1>
                <p className="text-gray-500 font-light">Our dedicated support team is available to assist you with any inquiries regarding our timepieces or services.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                {/* Contact Info */}
                <div className="space-y-12">
                    <div>
                        <h3 className="text-xl font-serif font-medium mb-6">Flagship Boutique</h3>
                        <div className="flex items-start space-x-4 text-gray-600 mb-4">
                            <MapPin className="mt-1 text-brand-accent" size={20} />
                            <p>123 Luxury Avenue<br />Geneva, Switzerland 1204</p>
                        </div>
                        <div className="flex items-center space-x-4 text-gray-600 mb-4">
                            <Phone className="text-brand-accent" size={20} />
                            <p>+41 22 555 0123</p>
                        </div>
                        <div className="flex items-center space-x-4 text-gray-600">
                            <Mail className="text-brand-accent" size={20} />
                            <p>concierge@brandname.com</p>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-serif font-medium mb-6">Service Center Hours</h3>
                        <p className="text-gray-600">Monday - Friday: 09:00 - 18:00 (CET)</p>
                        <p className="text-gray-600">Saturday: 10:00 - 17:00 (CET)</p>
                        <p className="text-gray-600">Sunday: Closed</p>
                    </div>
                </div>

                {/* Form */}
                <div className="bg-gray-50 p-8 border border-gray-100 rounded-sm">
                    {status === 'success' ? (
                        <div className="h-full flex flex-col items-center justify-center text-center">
                            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                                <Mail size={32} />
                            </div>
                            <h3 className="text-xl font-medium mb-2">Message Sent</h3>
                            <p className="text-gray-500">Thank you for contacting us. We will respond shortly.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold uppercase tracking-wider text-gray-700 mb-2">Name</label>
                                <input required type="text" className="w-full px-4 py-3 border border-gray-200 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none transition-colors" placeholder="Your Name" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold uppercase tracking-wider text-gray-700 mb-2">Email</label>
                                <input required type="email" className="w-full px-4 py-3 border border-gray-200 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none transition-colors" placeholder="email@example.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold uppercase tracking-wider text-gray-700 mb-2">Message</label>
                                <textarea required rows={4} className="w-full px-4 py-3 border border-gray-200 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none transition-colors" placeholder="How can we assist you?" />
                            </div>
                            <Button size="lg" fullWidth className="tracking-widest uppercase bg-slate-900 hover:bg-brand-accent text-white">
                                Send Message
                            </Button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};
