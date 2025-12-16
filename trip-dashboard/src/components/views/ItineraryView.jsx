import React, { useState } from 'react';
import { MapPin, Clock, Wallet, Camera, ExternalLink, ChevronDown, ChevronUp, CheckCircle, Sun } from 'lucide-react';
import MapView from '../MapView';

// --- PlaceCard Component ---
const PlaceCard = ({ place, index, activePlaceIndex, setActivePlaceIndex, handleHover, currencySymbol }) => { // <-- Accept Prop
  const isOpen = activePlaceIndex === index;

  const toggleAccordion = () => {
    setActivePlaceIndex(isOpen ? null : index);
  };

    const hasLocation = place.location && place.location.latitude && place.location.longitude;

    const coordinates = hasLocation ? {
        lat: parseFloat(place.location.latitude), 
        lng: parseFloat(place.location.longitude),
        name: place.name,
        day: place.timeOfDay 
    } : null; 

  return (
    <div 
        className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm transition-all"
        onMouseEnter={() => hasLocation && handleHover(coordinates)}
        onMouseLeave={() => handleHover(null)} 
    >
      {/* Card Header */}
      <div 
        className="p-5 flex flex-col md:flex-row md:items-center justify-between cursor-pointer bg-slate-50/50 hover:bg-slate-50 transition-colors"
        onClick={toggleAccordion} 
      >
        <div className="flex gap-4 items-start">
          <div className="mt-1 p-2 bg-white border border-slate-200 rounded-lg text-indigo-600 shadow-sm">
             <Clock size={18} />
          </div>
          <div>
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide">{place.timeOfDay}</span>
            <h3 className="text-lg font-bold text-slate-900 leading-tight">{place.name}</h3>
            {place.travelTimeFromPrevious !== "0 minutes" && (
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <MapPin size={10}/> {place.distanceFromPrevious} travel ({place.travelTimeFromPrevious})
                </p>
            )}
          </div>
        </div>
        <div className="mt-4 md:mt-0 flex items-center gap-3">
             <span className="text-sm font-semibold text-slate-600 bg-white px-3 py-1 rounded-full border border-slate-200">
                {currencySymbol}{place.practicalInfo.estimatedCost} 
             </span>
            {isOpen ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
        </div>
      </div>

      {/* Expanded Content */}
      {isOpen && (
        <div className="p-5 border-t border-slate-100 bg-white space-y-6">
          <p className="text-slate-600 leading-relaxed">{place.description}</p>
          
          <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
            <h4 className="text-xs font-bold text-indigo-800 uppercase mb-2">Why Visit?</h4>
            <p className="text-sm text-indigo-700 italic">"{place.whyVisit}"</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Activities */}
            <div>
                <h4 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
                    <CheckCircle size={16} className="text-emerald-500"/> Activities
                </h4>
                <ul className="space-y-2">
                    {place.activities.map((act, idx) => (
                        <li key={idx} className="text-sm text-slate-600 pl-4 border-l-2 border-slate-200">{act}</li>
                    ))}
                </ul>
            </div>

            {/* Practical Info Grid */}
            <div className="bg-slate-50 p-4 rounded-xl space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Duration</span>
                    <span className="font-medium">{place.practicalInfo.duration}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Entry Fee</span>
                    <span className="font-medium text-right max-w-[60%]">{place.practicalInfo.entryFee}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Best Time</span>
                    <span className="font-medium text-right">{place.practicalInfo.bestTime}</span>
                </div>
            </div>
          </div>

          {/* Tips Section */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
             {place.tips.whatToBring.length > 0 && (
                 <div>
                     <p className="text-xs font-bold text-slate-400 uppercase mb-2">Bring</p>
                     <ul className="text-xs text-slate-600 space-y-1 list-disc pl-4">
                         {place.tips.whatToBring.map((item, i) => <li key={i}>{item}</li>)}
                     </ul>
                 </div>
             )}
             {place.tips.safetyNotes.length > 0 && (
                 <div>
                     <p className="text-xs font-bold text-rose-400 uppercase mb-2">Safety</p>
                     <ul className="text-xs text-slate-600 space-y-1 list-disc pl-4">
                         {place.tips.safetyNotes.map((item, i) => <li key={i}>{item}</li>)}
                     </ul>
                 </div>
             )}
              {place.tips.photoSpots.length > 0 && (
                 <div>
                     <p className="text-xs font-bold text-amber-400 uppercase mb-2 flex items-center gap-1"><Camera size={12}/> Photo Spots</p>
                     <ul className="text-xs text-slate-600 space-y-1 list-disc pl-4">
                         {place.tips.photoSpots.map((item, i) => <li key={i}>{item}</li>)}
                     </ul>
                 </div>
             )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <a href={place.googlemapintegrationlink} target="_blank" rel="noreferrer" className="flex-1 py-2 text-center text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50">
                Open in Maps <ExternalLink size={12} className='inline ml-1'/>
            </a>
            <a href={place.addtocalendar} target="_blank" rel="noreferrer" className="flex-1 py-2 text-center text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 shadow-sm">
                Add to Calendar
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

// --- ItineraryView Component ---
const ItineraryView = ({ days, currencySymbol }) => { // <-- Accept Prop
  const [activeDay, setActiveDay] = useState(1);
  const [activePlaceIndex, setActivePlaceIndex] = useState(0); 
  const [hoveredPlace, setHoveredPlace] = useState(null); 

    const activeDayData = days.find(d => d.day === activeDay);

    const placesForMap = activeDayData && Array.isArray(activeDayData.places) 
  ? activeDayData.places
      .filter(p => p.location && p.location.latitude && p.location.longitude) 
      .map((p, index) => ({
          lat: parseFloat(p.location.latitude), 
          lng: parseFloat(p.location.longitude),
          name: p.name,
          day: p.timeOfDay,
          active: index === activePlaceIndex
      }))
  : [];
  
  const focusCoordinates = hoveredPlace || placesForMap.find((_, index) => index === activePlaceIndex) || null;

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-extrabold text-slate-900">Daily Itinerary & Map</h1>

      {/* Day Selector Tabs */}
      <div className="sticky top-0 z-10 bg-slate-50/95 backdrop-blur-sm py-3 border-b border-slate-200 overflow-x-auto">
          <div className="flex space-x-3">
              {days.map(day => (
                  <button
                      key={day.day}
                      onClick={() => {
                          setActiveDay(day.day);
                          setActivePlaceIndex(0); 
                          setHoveredPlace(null);
                      }}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex-shrink-0 ${
                          activeDay === day.day 
                              ? 'bg-indigo-600 text-white shadow-md' 
                              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                      }`}
                  >
                      Day {day.day} - {day.theme}
                  </button>
              ))}
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Itinerary Details */}
        <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <h2 className="text-xl font-bold text-slate-800">Places to Visit</h2>
                <div className="flex items-center gap-2 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-lg border border-amber-100 text-sm font-medium">
                    <Sun size={16} />
                    {activeDayData.weather}
                </div>
            </div>
            
            {activeDayData.places.map((place, index) => (
                <PlaceCard 
                    key={index}
                    place={place}
                    index={index}
                    activePlaceIndex={activePlaceIndex}
                    setActivePlaceIndex={setActivePlaceIndex}
                    handleHover={setHoveredPlace} 
                    currencySymbol={currencySymbol} // <-- Pass Prop
                />
            ))}

            {/* Day Summary */}
             <div className="mt-8 bg-slate-900 rounded-2xl p-6 text-slate-300 text-sm">
                <h4 className="text-white font-bold mb-4 flex items-center gap-2"><Wallet size={16}/> Day {activeDay} Financial Summary</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(activeDayData.daySummary.spending).map(([key, value]) => (
                        key !== 'total' && (
                            <div key={key}>
                                <p className="text-xs uppercase tracking-wider text-slate-500">{key}</p>
                                <p className="font-mono text-white">{currencySymbol}{value}</p> 
                            </div>
                        )
                    ))}
                    <div className="col-span-2 md:col-span-4 border-t border-slate-700 pt-3 mt-1 flex justify-between items-center">
                        <span className="font-bold text-white">Total Daily Spend</span>
                        <span className="font-bold text-lg text-white">{currencySymbol}{activeDayData.daySummary.spending.total}</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Right Column: Map */}
        <div className="lg:col-span-1 sticky top-20 h-[calc(100vh-100px)]"> 
            <MapView 
                places={placesForMap}
                focusCoordinates={focusCoordinates}
            />
        </div>
        
      </div>
    </div>
  );
};

export default ItineraryView;