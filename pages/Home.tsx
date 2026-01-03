
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, MapPin, Gauge } from 'lucide-react';
import { TESLA_CONFIG, PICKUP_LOCATION } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=2000" 
          alt="Tesla Model Y" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        
        <div className="relative z-10 max-w-4xl space-y-6">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase italic">
            Model Y <span className="text-red-600 underline decoration-2">Long Range</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 font-light max-w-2xl mx-auto">
            Experience the pinnacle of electric performance in the heart of Philadelphia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link 
              to="/book" 
              className="px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
            >
              BOOK NOW <ArrowRight size={18} />
            </Link>
            <Link 
              to="/faq" 
              className="px-10 py-4 border border-white text-white font-bold rounded-full hover:bg-white/10 transition-all"
            >
              LEARN MORE
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
        <div className="space-y-2">
          <Zap className="mx-auto text-red-600 mb-4" size={32} />
          <h3 className="text-3xl font-bold">${TESLA_CONFIG.dailyRate}</h3>
          <p className="text-gray-500 text-sm uppercase tracking-widest">Daily Rate</p>
        </div>
        <div className="space-y-2">
          <Shield className="mx-auto text-red-600 mb-4" size={32} />
          <h3 className="text-3xl font-bold">${TESLA_CONFIG.securityDeposit}</h3>
          <p className="text-gray-500 text-sm uppercase tracking-widest">Security Deposit</p>
        </div>
        <div className="space-y-2">
          <Gauge className="mx-auto text-red-600 mb-4" size={32} />
          <h3 className="text-3xl font-bold">{TESLA_CONFIG.mileageLimit}</h3>
          <p className="text-gray-500 text-sm uppercase tracking-widest">Miles / Day Inc.</p>
        </div>
        <div className="space-y-2">
          <MapPin className="mx-auto text-red-600 mb-4" size={32} />
          <h3 className="text-3xl font-bold italic">PHL</h3>
          <p className="text-gray-500 text-sm uppercase tracking-widest">{PICKUP_LOCATION.split(',')[0]}</p>
        </div>
      </section>

      {/* Feature Section */}
      <section className="bg-[#050505] py-24 px-6 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-bold tracking-tight">Standard Features</h2>
            <ul className="space-y-6">
              {[
                { title: 'Autopilot Included', desc: 'Enhanced safety and convenience on the highways.' },
                { title: 'Premium Audio', desc: 'A 13-speaker immersive sound system for your playlist.' },
                { title: 'Glass Roof', desc: 'Expansive views from any seat in the cabin.' },
                { title: 'Instant Torque', desc: '0-60 mph in 4.8 seconds of pure silent power.' },
              ].map((f, i) => (
                <li key={i} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-600/20 flex items-center justify-center text-red-600 shrink-0 mt-1">
                    <Zap size={14} />
                  </div>
                  <div>
                    <h4 className="font-bold">{f.title}</h4>
                    <p className="text-gray-500 text-sm">{f.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1200" 
              alt="Tesla Interior" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
