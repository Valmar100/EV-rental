
import React, { useState, useEffect } from 'react';
import { Calendar, Upload, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { TESLA_CONFIG } from '../constants';
import { verifyLicenseImage } from '../services/geminiService';

const Book: React.FC = () => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [mileage, setMileage] = useState('100');
  const [licenseBase64, setLicenseBase64] = useState<string | null>(null);
  const [agreement, setAgreement] = useState(false);
  const [verification, setVerification] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [step, setStep] = useState(1);

  const calculateTotal = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24)));
    
    const base = days * TESLA_CONFIG.dailyRate;
    const estMileage = Number(mileage);
    const allowed = days * TESLA_CONFIG.mileageLimit;
    const overage = Math.max(0, estMileage - allowed) * TESLA_CONFIG.extraMileageFee;
    
    return base + overage;
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = (reader.result as string).split(',')[1];
      setLicenseBase64(base64String);
      const result = await verifyLicenseImage(base64String);
      setVerification(result);
      setLoading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleConfirm = () => {
    setSubmitting(true);
    setTimeout(() => {
      setStep(3);
      setSubmitting(false);
    }, 2000);
  };

  if (step === 3) {
    return (
      <div className="max-w-lg mx-auto py-32 px-6 text-center space-y-6">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500 rounded-full text-black mb-4">
          <CheckCircle2 size={40} />
        </div>
        <h1 className="text-4xl font-black tracking-tighter italic uppercase">Booking Confirmed!</h1>
        <p className="text-gray-400">Your Model Y will be ready in Philadelphia. Check your email for contactless pickup instructions.</p>
        <button 
          onClick={() => window.location.hash = "/"}
          className="w-full bg-white text-black py-4 rounded-xl font-bold hover:bg-gray-200 transition-colors"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 lg:grid lg:grid-cols-2 lg:gap-16">
      <div className="space-y-10">
        <div>
          <h1 className="text-4xl font-black italic uppercase mb-2">Configure Rental</h1>
          <p className="text-gray-500">Select your dates and provide driver details.</p>
        </div>

        {/* Form */}
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Start Date</label>
              <div className="relative">
                <input 
                  type="date" 
                  value={startDate} 
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:ring-1 focus:ring-red-600 outline-none" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">End Date</label>
              <input 
                type="date" 
                value={endDate} 
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:ring-1 focus:ring-red-600 outline-none" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Estimated Trip Mileage (Total)</label>
            <div className="relative">
              <input 
                type="range" 
                min="0" 
                max="5000" 
                step="50" 
                value={mileage} 
                onChange={(e) => setMileage(e.target.value)}
                className="w-full accent-red-600 h-2 bg-white/10 rounded-lg appearance-none cursor-pointer" 
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono">
                <span>0 miles</span>
                <span className="text-white font-bold">{mileage} miles</span>
                <span>5000 miles</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-gray-500 font-bold">Driver License (AI Verified)</label>
            <div className={`relative border-2 border-dashed rounded-2xl p-8 transition-all text-center ${
              verification ? 'border-green-500/50 bg-green-500/5' : 'border-white/10 hover:border-white/30'
            }`}>
              {loading ? (
                <div className="flex flex-col items-center gap-3">
                  <Loader2 className="animate-spin text-red-600" />
                  <p className="text-sm font-medium">Gemini is verifying your license...</p>
                </div>
              ) : verification ? (
                <div className="flex flex-col items-center gap-2">
                  <CheckCircle2 className="text-green-500" size={32} />
                  <p className="font-bold text-lg">Verified: {verification.name}</p>
                  <p className="text-xs text-gray-400">Expiration: {verification.expiration}</p>
                </div>
              ) : (
                <label className="cursor-pointer">
                  <Upload className="mx-auto mb-4 text-gray-500" size={32} />
                  <span className="text-sm text-gray-400">Click to upload license image</span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </label>
              )}
            </div>
          </div>

          <label className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/[0.08] transition-colors">
            <input 
              type="checkbox" 
              checked={agreement} 
              onChange={(e) => setAgreement(e.target.checked)}
              className="mt-1 accent-red-600" 
            />
            <span className="text-sm text-gray-400 leading-tight">
              I agree to the rental policy, including $250 security deposit and $35 recharge fee if returned below 80%.
            </span>
          </label>
        </div>
      </div>

      {/* Summary Box */}
      <div className="mt-12 lg:mt-0">
        <div className="sticky top-24 bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6">
          <h2 className="text-2xl font-bold uppercase italic tracking-tighter">Pricing Summary</h2>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center py-4 border-b border-white/5">
              <span className="text-gray-400">Daily Rate (${TESLA_CONFIG.dailyRate} x {Math.max(1, Math.ceil(((new Date(endDate).getTime() - new Date(startDate).getTime()) || 0) / (1000 * 3600 * 24)))} days)</span>
              <span className="font-mono text-xl">${(Math.max(1, Math.ceil(((new Date(endDate).getTime() - new Date(startDate).getTime()) || 0) / (1000 * 3600 * 24)))) * TESLA_CONFIG.dailyRate}</span>
            </div>
            <div className="flex justify-between items-center py-4 border-b border-white/5">
              <span className="text-gray-400">Security Deposit (Refundable)</span>
              <span className="font-mono text-xl">${TESLA_CONFIG.securityDeposit}</span>
            </div>
            <div className="flex justify-between items-center py-4 border-b border-white/5">
              <span className="text-gray-400">Est. Overage ({Math.max(0, Number(mileage) - (TESLA_CONFIG.mileageLimit * Math.max(1, Math.ceil(((new Date(endDate).getTime() - new Date(startDate).getTime()) || 0) / (1000 * 3600 * 24)))))} miles)</span>
              <span className="font-mono text-xl">${(Math.max(0, Number(mileage) - (TESLA_CONFIG.mileageLimit * Math.max(1, Math.ceil(((new Date(endDate).getTime() - new Date(startDate).getTime()) || 0) / (1000 * 3600 * 24)))))) * TESLA_CONFIG.extraMileageFee}</span>
            </div>
          </div>

          <div className="pt-4 flex justify-between items-end">
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-widest text-red-600 font-black italic">Due Now</span>
              <div className="text-5xl font-black font-mono tracking-tighter">
                ${calculateTotal() + TESLA_CONFIG.securityDeposit}
              </div>
            </div>
          </div>

          <button 
            disabled={!agreement || !verification || submitting || !startDate || !endDate}
            onClick={handleConfirm}
            className={`w-full py-5 rounded-2xl font-black text-xl tracking-tighter transition-all flex items-center justify-center gap-3 ${
              agreement && verification && !submitting && startDate && endDate
                ? 'bg-red-600 text-white hover:bg-red-700 shadow-xl shadow-red-600/20' 
                : 'bg-white/10 text-white/30 cursor-not-allowed'
            }`}
          >
            {submitting ? <Loader2 className="animate-spin" /> : 'SECURE BOOKING'}
          </button>

          {!verification && (
            <div className="flex items-center gap-2 text-xs text-amber-500 font-medium bg-amber-500/10 p-3 rounded-lg">
              <AlertCircle size={14} />
              AI verification required to unlock booking.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Book;
