import React from 'react';
import { MapPin, Calendar, Users, Briefcase, Clock, Globe } from 'lucide-react';

const OverviewView = ({ data }) => {
  const { tripOverview } = data;

  const DetailItem = ({ icon: Icon, label, value }) => (
    <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
      <div className="p-3 bg-indigo-50 text-indigo-600 rounded-full">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{label}</p>
        <p className="text-slate-800 font-semibold">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="relative bg-slate-900 rounded-3xl p-8 md:p-12 text-white overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        
        <div className="relative z-10">
          <h2 className="text-5xl font-extrabold mb-4 tracking-tight">{tripOverview.destination}</h2>
          <p className="text-xl text-indigo-100 font-light">{tripOverview.tripType}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <DetailItem icon={Calendar} label="Dates" value={`${tripOverview.startDate} to ${tripOverview.endDate}`} />
        <DetailItem icon={Clock} label="Duration" value={tripOverview.duration} />
        <DetailItem icon={Users} label="Companions" value={tripOverview.companions} />
        <DetailItem icon={Globe} label="Currency" value={tripOverview.currency} />
        <DetailItem icon={Briefcase} label="Trip Type" value={tripOverview.tripType} />
      </div>
    </div>
  );
};

export default OverviewView;