import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Watch, ShieldCheck, Globe } from 'lucide-react';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { Helmet } from 'react-helmet-async';

export const Home = () => {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    return (
        <>
            <Helmet>
                <title>BrandName | Luxury Swiss Timepieces</title>
                <meta name="description" content="Discover our collection of precision-crafted Swiss watches. Luxury, performance, and heritage in every timepiece." />
            </Helmet>

            <Hero onShopNow={() => navigate('/shop')} />

            {/* Featured Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-100 pb-6">
                    <div className="mb-4 md:mb-0">
                        <span className="text-brand-accent text-sm font-bold tracking-[0.2em] uppercase block mb-2">New Arrivals</span>
                        <h2 className="text-4xl font-serif font-medium text-slate-900">Latest Timepieces</h2>
                    </div>
                    <Link
                        to="/shop"
                        className="group flex items-center text-sm font-bold uppercase tracking-widest hover:text-brand-accent transition-colors"
                    >
                        View Full Collection <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                    {MOCK_PRODUCTS.slice(0, 4).map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={addToCart}
                            onClick={(p) => navigate(`/product/${p.id}`)}
                        />
                    ))}
                </div>
            </section>

            {/* Value Props / Philosophy */}
            <section className="bg-slate-900 text-white py-32 relative overflow-hidden">
                {/* Decorative Element */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
                        <div className="flex flex-col items-center group">
                            <div className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center mb-8 group-hover:border-brand-accent transition-colors duration-500">
                                <Watch size={28} className="text-white group-hover:text-brand-accent transition-colors" />
                            </div>
                            <h3 className="text-xl font-serif font-medium mb-4">Swiss Precision</h3>
                            <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-light">Each movement is COSC certified, ensuring accuracy within -4/+6 seconds per day.</p>
                        </div>
                        <div className="flex flex-col items-center group">
                            <div className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center mb-8 group-hover:border-brand-accent transition-colors duration-500">
                                <ShieldCheck size={28} className="text-white group-hover:text-brand-accent transition-colors" />
                            </div>
                            <h3 className="text-xl font-serif font-medium mb-4">5-Year Warranty</h3>
                            <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-light">We stand behind our craftsmanship. Every timepiece is covered by an extensive international warranty.</p>
                        </div>
                        <div className="flex flex-col items-center group">
                            <div className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center mb-8 group-hover:border-brand-accent transition-colors duration-500">
                                <Globe size={28} className="text-white group-hover:text-brand-accent transition-colors" />
                            </div>
                            <h3 className="text-xl font-serif font-medium mb-4">Global Concierge</h3>
                            <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-light">Priority support and complimentary maintenance service available at our boutiques worldwide.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};
