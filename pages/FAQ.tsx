
import React from 'react';
import { FAQ_ITEMS } from '../constants';
import { HelpCircle } from 'lucide-react';

const FAQ: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-3 bg-red-600 rounded-2xl text-white">
          <HelpCircle size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-black italic uppercase">General FAQ</h1>
          <p className="text-gray-500">Everything you need to know about your Tesla experience.</p>
        </div>
      </div>

      <div className="space-y-6">
        {FAQ_ITEMS.map((item, idx) => (
          <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-colors">
            <h3 className="text-xl font-bold mb-3">{item.q}</h3>
            <p className="text-gray-400 leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 p-8 bg-gradient-to-br from-red-600/20 to-black border border-red-600/30 rounded-3xl text-center">
        <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
        <p className="text-gray-400 mb-6">Our AI support is available 24/7 at the bottom right of your screen.</p>
        <a href="mailto:support@teslarentphilly.com" className="text-white underline font-medium">Contact Support</a>
      </div>
    </div>
  );
};

export default FAQ;
