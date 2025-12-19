
import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { MobilePrize } from '../types';

const Claim: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const prize = location.state?.prize as MobilePrize;

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    zip: ''
  });

  const [submitted, setSubmitted] = useState(false);

  if (!prize) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">No prize to claim!</h2>
          <Link to="/game" className="text-blue-500 hover:underline">Go spin the wheel</Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10 text-center shadow-2xl animate-fade-in relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-green-500"></div>
          
          <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl border border-green-500/30">
            <i className="fas fa-check-double"></i>
          </div>
          
          <h2 className="font-orbitron text-2xl font-black mb-4 uppercase tracking-tighter">SUCCESS!</h2>
          <p className="text-xl text-white font-medium mb-6 leading-relaxed">
            Apka gift apko fix 1 month pe aa jaya ga
          </p>
          
          <p className="text-slate-400 text-sm mb-10 leading-relaxed">
            Our team is verifying your delivery details. You will receive a tracking number on your phone shortly.
          </p>

          <Link 
            to="/" 
            className="block w-full py-5 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-black tracking-widest transition-all"
          >
            RETURN HOME
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Prize Info Card */}
          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-[2rem] backdrop-blur-md">
            <div className="flex items-center gap-4 mb-8">
                <Link to="/game" className="text-slate-500 hover:text-white transition-colors">
                    <i className="fas fa-arrow-left"></i>
                </Link>
                <h2 className="font-orbitron font-bold text-xl uppercase tracking-widest">CLAIM PRIZE</h2>
            </div>
            
            <div className="relative aspect-square rounded-2xl overflow-hidden mb-6 border border-slate-800 group">
                <img src={prize.image} className="w-full h-full object-cover" alt={prize.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                    <div className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-1">{prize.brand}</div>
                    <div className="text-lg font-bold text-white">{prize.name}</div>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-slate-800">
                    <span className="text-slate-500 text-sm uppercase font-bold tracking-widest">Status</span>
                    <span className="text-green-500 text-sm font-bold uppercase">Ready to Ship</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-800">
                    <span className="text-slate-500 text-sm uppercase font-bold tracking-widest">Courier</span>
                    <span className="text-white text-sm font-bold uppercase">Standard International</span>
                </div>
            </div>
          </div>

          {/* Address Form */}
          <div className="bg-slate-900 border border-slate-800 p-8 md:p-10 rounded-[2rem] shadow-xl">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <i className="fas fa-truck-fast text-blue-500"></i> Delivery Address
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Full Name</label>
                <div className="relative">
                    <i className="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-slate-600"></i>
                    <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-all text-white"
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Phone Number</label>
                <div className="relative">
                    <i className="fas fa-phone absolute left-4 top-1/2 -translate-y-1/2 text-slate-600"></i>
                    <input 
                        required
                        type="tel" 
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-all text-white"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Shipping Address</label>
                <div className="relative">
                    <i className="fas fa-location-dot absolute left-4 top-4 text-slate-600"></i>
                    <textarea 
                        required
                        placeholder="123 Street Name, Apartment, Suite..."
                        rows={3}
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-all text-white resize-none"
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                    ></textarea>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">City</label>
                    <input 
                        required
                        type="text" 
                        placeholder="Karachi"
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 transition-all text-white"
                        value={formData.city}
                        onChange={(e) => setFormData({...formData, city: e.target.value})}
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Zip Code</label>
                    <input 
                        required
                        type="text" 
                        placeholder="75500"
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-4 px-6 focus:outline-none focus:border-blue-500 transition-all text-white"
                        value={formData.zip}
                        onChange={(e) => setFormData({...formData, zip: e.target.value})}
                    />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black tracking-widest transition-all shadow-xl shadow-blue-900/30 flex items-center justify-center gap-3 mt-4"
              >
                CONFIRM DELIVERY <i className="fas fa-paper-plane"></i>
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Claim;
