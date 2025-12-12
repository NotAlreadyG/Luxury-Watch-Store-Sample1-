import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { Product } from '../types';
import { Helmet } from 'react-helmet-async';

export const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState<Product | undefined>(undefined);

    useEffect(() => {
        // Simulate API fetch or find in static data
        const found = MOCK_PRODUCTS.find(p => p.id === id);
        setProduct(found);
        if (!found) {
            // Optionally redirect or show specific not found state
        }
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) {
        return (
            <div className="min-h-[50vh] flex items-center justify-center">
                <p>Product not found.</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 animate-fade-in">
            <Helmet>
                <title>{product.name} | BrandName</title>
                <meta name="description" content={product.description} />
            </Helmet>
            <nav className="flex items-center text-xs uppercase tracking-wider text-gray-500 mb-10">
                <Link
                    to="/shop"
                    className="hover:text-brand-accent transition-colors flex items-center group font-medium"
                >
                    <ArrowRight size={14} className="rotate-180 mr-2 group-hover:-translate-x-1 transition-transform" />
                    Collection
                </Link>
                <span className="mx-3 text-gray-300">/</span>
                <span className="text-slate-900 font-bold">{product.category}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                {/* Image Side */}
                <div className="bg-gray-100 aspect-[4/5] overflow-hidden rounded-sm relative shadow-lg group">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
                    />
                </div>

                {/* Details Side */}
                <div className="flex flex-col pt-4">
                    <div className="mb-8 border-b border-gray-100 pb-8">
                        <span className="text-sm font-bold tracking-[0.2em] text-brand-accent uppercase mb-4 block">
                            {product.category}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-serif font-medium text-slate-900 mb-6 leading-tight">
                            {product.name}
                        </h1>
                        <p className="text-3xl font-light text-slate-900">
                            ${product.price.toLocaleString()}
                        </p>
                    </div>

                    <div className="prose prose-lg text-gray-600 leading-relaxed mb-10 font-light">
                        <p>{product.description}</p>
                    </div>

                    <div className="mb-10 bg-gray-50 p-6 border border-gray-100 rounded-sm">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 mb-4">Technical Specifications</h3>
                        <ul className="space-y-4">
                            {product.features.map((feature, i) => (
                                <li key={i} className="flex items-center text-sm text-gray-600">
                                    <div className="w-1.5 h-1.5 bg-brand-accent rounded-full mr-3" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-auto space-y-4">
                        <Button
                            size="lg"
                            fullWidth
                            onClick={() => addToCart(product)}
                            className="h-16 text-base tracking-widest uppercase bg-slate-900 hover:bg-brand-accent hover:text-white transition-all duration-300 shadow-none hover:shadow-xl"
                        >
                            Acquire Timepiece
                        </Button>
                        <p className="text-center text-xs text-gray-400 mt-4">
                            Ships within 24 hours in a secure, insured package.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
