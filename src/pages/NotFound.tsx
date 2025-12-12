import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export const NotFound = () => {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
            <Helmet>
                <title>Page Not Found | BrandName</title>
            </Helmet>
            <h1 className="text-9xl font-serif text-gray-200 mb-4">404</h1>
            <h2 className="text-3xl font-serif text-slate-900 mb-6">Page Not Found</h2>
            <p className="text-gray-500 mb-8 max-w-md">The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
            <Link to="/" className="text-brand-accent font-bold uppercase tracking-widest hover:text-slate-900 transition-colors border-b border-brand-accent pb-1">
                Return Home
            </Link>
        </div>
    );
};
