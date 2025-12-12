import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          <div className="col-span-1 md:col-span-1">
            <span className="font-serif text-2xl font-bold tracking-tight block mb-2">BRAND NAME</span>
            <span className="text-xs uppercase tracking-[0.3em] text-gray-500 block mb-6">Genève</span>
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              Crafting legacy through precision engineering. Since 1924, BrandName has defined the art of Swiss watchmaking, blending tradition with avant-garde innovation.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-brand-accent">Collections</h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li className="hover:text-white cursor-pointer transition-colors">Grand Complications</li>
              <li className="hover:text-white cursor-pointer transition-colors">Diver Pro</li>
              <li className="hover:text-white cursor-pointer transition-colors">Aviator</li>
              <li className="hover:text-white cursor-pointer transition-colors">Vintage 1958</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-brand-accent">Client Services</h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li className="hover:text-white cursor-pointer transition-colors">Service Center</li>
              <li className="hover:text-white cursor-pointer transition-colors">Authenticity Check</li>
              <li className="hover:text-white cursor-pointer transition-colors">Warranty Extension</li>
              <li className="hover:text-white cursor-pointer transition-colors">Book an Appointment</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-6 text-brand-accent">The Newsletter</h4>
            <p className="text-gray-400 text-sm mb-6 font-light">Receive invitations to exclusive product launches and private events.</p>
            <div className="flex border-b border-gray-700 pb-2">
              <input
                type="email"
                placeholder="Email address"
                className="bg-transparent border-none text-white text-sm px-0 py-2 w-full focus:ring-0 placeholder-gray-600"
              />
              <button className="text-brand-accent text-sm font-medium hover:text-white transition-colors uppercase tracking-wider">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 font-medium uppercase tracking-wider">
          <p>&copy; 2024 BrandName Watch Company. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
            <span className="hover:text-white cursor-pointer transition-colors">Legal</span>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-500 text-sm font-light">
            This is a sample website made by <span className="text-white font-medium">Aditya Gusain</span>.
            If you want to make the same or hire me, visit <a href="https://gusain-dev.vercel.app" target="_blank" rel="noopener noreferrer" className="text-brand-accent hover:text-white transition-colors border-b border-brand-accent/30 pb-0.5 hover:border-brand-accent">gusain-dev.vercel.app</a>
          </p>
        </div>
      </div>
    </footer>
  );
};