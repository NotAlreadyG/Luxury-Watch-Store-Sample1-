import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { Helmet } from 'react-helmet-async';

export const Shop = () => {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <Helmet>
                <title>Collection | BrandName Timepieces</title>
                <meta name="description" content="Explore our full collection of luxury timepieces. From divers to dress watches." />
            </Helmet>
            <div className="text-center max-w-2xl mx-auto mb-16">
                <span className="text-brand-accent text-sm font-bold tracking-[0.2em] uppercase block mb-3">Catalogue</span>
                <h1 className="text-5xl font-serif font-medium mb-6 text-slate-900">The Collection</h1>
                <p className="text-gray-500 font-light">Discover our range of meticulously crafted timepieces, from robust divers to elegant dress watches.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
                {MOCK_PRODUCTS.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={addToCart}
                        onClick={(p) => navigate(`/product/${p.id}`)}
                    />
                ))}
            </div>
        </div>
    );
};
