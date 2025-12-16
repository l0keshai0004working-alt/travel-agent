import React from 'react';
import { Plane, Car, MapPin, Star, ShieldCheck, Wifi, Utensils, Zap, Bus, Train } from 'lucide-react';

const LogisticsView = ({ transport, hotel, currencySymbol }) => { // <-- Accept Prop
  const isFlight = !!transport.flight;
  const tData = isFlight ? transport.flight : transport.road;

  // Icons map for hotel amenities (primitive matching)
  const getAmenityIcon = (text) => {
    const t = text.toLowerCase();
    if (t.includes('wifi')) return <Wifi size={14} />;
    if (t.includes('food') || t.includes('restaurant')) return <Utensils size={14} />;
    if (t.includes('power')) return <Zap size={14} />;
    return <Star size={14} />;
  };

  const amenitiesList = Array.isArray(hotel.Amenities) 
    ? hotel.Amenities 
    : (typeof hotel.Amenities === 'string' ? hotel.Amenities.split(',') : []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      {/* Transport Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          {isFlight ? <Plane className="text-indigo-600"/> : <Car className="text-indigo-600"/>}
          Travel Logistics
        </h2>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            {isFlight ? (
                <>
                    <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                        <div>
                            <p className="text-xs text-slate-400 uppercase">From</p>
                            <p className="font-bold text-slate-800">{tData.Nearest_airport_from_current_destination}</p>
                        </div>
                        <div className="px-4 text-slate-300">✈️</div>
                        <div className="text-right">
                            <p className="text-xs text-slate-400 uppercase">To</p>
                            <p className="font-bold text-slate-800">{tData.Nearest_airport_from_visiting_destination}</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-50 p-3 rounded-lg">
                            <p className="text-xs text-slate-500">Duration</p>
                            <p className="font-semibold">{tData['Approx_time_of_flight(duration)']}</p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg">
                            <p className="text-xs text-slate-500">Est. Cost</p>
                            <p className="font-semibold text-green-600">{currencySymbol}{tData.Approx_cost}</p>
                        </div>
                    </div>
                </>
            ) : (
                <div className="space-y-4">
                    <p className="font-medium text-slate-800">Transport Options</p>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg">
                            <div className="flex items-center gap-2"><Train size={16}/> <span>Train</span></div>
                            <div className="text-right">
                                <p className="font-bold">{currencySymbol}{tData.cost.train}</p>
                                <p className="text-xs text-slate-500">{tData.approx_time.train}</p>
                            </div>
                        </div>
                         <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg">
                            <div className="flex items-center gap-2"><Bus size={16}/> <span>Bus</span></div>
                            <div className="text-right">
                                <p className="font-bold">{currencySymbol}{tData.cost.bus}</p>
                                <p className="text-xs text-slate-500">{tData.approx_time.bus}</p>
                            </div>
                        </div>
                         <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg">
                            <div className="flex items-center gap-2"><Car size={16}/> <span>Cab</span></div>
                            <div className="text-right">
                                <p className="font-bold">{currencySymbol}{tData.cost.cab}</p>
                                <p className="text-xs text-slate-500">{tData.approx_time.cab}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </div>

      {/* Hotel Section */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <MapPin className="text-rose-600"/> Accommodation
        </h2>
        
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-bold text-slate-900">{hotel.name}</h3>
                    <p className="text-sm text-slate-500 mt-1">{hotel.address}</p>
                </div>
                <div className="bg-yellow-50 text-yellow-700 px-2 py-1 rounded flex items-center gap-1 font-bold text-sm">
                    <Star size={14} fill="currentColor" /> {hotel.Rating}
                </div>
            </div>

            <div className="flex-1">
                <p className="text-xs font-bold text-slate-400 uppercase mb-3">Amenities</p>
                <div className="flex flex-wrap gap-2">
                    {amenitiesList.map((item, idx) => (
                        <span key={idx} className="bg-slate-50 text-slate-600 text-xs px-3 py-1.5 rounded-full border border-slate-100 flex items-center gap-2">
                            {getAmenityIcon(typeof item === 'string' ? item : '')}
                            {typeof item === 'string' ? item.trim() : item}
                        </span>
                    ))}
                </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-end">
                <div>
                    <p className="text-xs text-slate-400">Nightly Rate</p>
                    <p className="text-2xl font-bold text-slate-800">{currencySymbol}{hotel.price}</p>
                </div>
                <button className="text-indigo-600 text-sm font-semibold hover:underline">
                    View on Map
                </button>
            </div>
        </div>
      </div>

    </div>
  );
};

export default LogisticsView;