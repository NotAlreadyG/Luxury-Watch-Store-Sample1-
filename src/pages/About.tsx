import React from 'react';
import { Helmet } from 'react-helmet-async';

export const About = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
            <Helmet>
                <title>Our Heritage | BrandName</title>
                <meta name="description" content="A century of excellence in horological innovation." />
            </Helmet>
            <span className="text-brand-accent text-sm font-bold tracking-[0.2em] uppercase block mb-6">Our Heritage</span>
            <h1 className="text-5xl md:text-6xl font-serif font-medium mb-12 text-slate-900">A Century of Excellence</h1>
            <div className="prose prose-xl mx-auto text-gray-600 font-light leading-relaxed mb-16">
                <p className="mb-8">
                    Founded in the heart of Geneva, BrandName has been a beacon of horological innovation for over a century. We believe that a watch is not merely a device to tell time, but a testament to human ingenuity and a companion for life's most significant moments.
                </p>
                <p>
                    Our master watchmakers spend countless hours assembling each movement by hand, ensuring that every BrandName timepiece meets the highest standards of accuracy and durability. We don't just build watches; we craft legacies.
                </p>
            </div>
            <img
                src="https://images.unsplash.com/photo-1596522354898-12d7c5885065?q=80&w=1600&auto=format&fit=crop"
                alt="Watchmaker"
                className="w-full h-auto shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
        </div>
    );
};
