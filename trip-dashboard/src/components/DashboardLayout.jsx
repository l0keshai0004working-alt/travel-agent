import React, { useState } from 'react';
import { LayoutDashboard, Map, Plane, Wallet, ClipboardCheck, Menu, X } from 'lucide-react';
import OverviewView from './views/OverviewView';
import ItineraryView from './views/ItineraryView';
import LogisticsView from './views/LogisticsView';
import BudgetView from './views/BudgetView';
import PreparationView from './views/PreparationView';

// --- Currency Mapping Utility ---
const currencyMap = {
  USD: '$',    // US Dollar
  EUR: '€',    // Euro
  GBP: '£',    // British Pound
  INR: '₹',    // Indian Rupee
  JPY: '¥',    // Japanese Yen
  AUD: 'A$',   // Australian Dollar
  CAD: 'C$',   // Canadian Dollar
  CHF: 'CHF',  // Swiss Franc
  CNY: '¥',    // Chinese Yuan
  SEK: 'kr',   // Swedish Krona
  NZD: 'NZ$',  // New Zealand Dollar
  MXN: '$',    // Mexican Peso
  SGD: 'S$',   // Singapore Dollar
  HKD: 'HK$',  // Hong Kong Dollar
  NOK: 'kr',   // Norwegian Krone
  KRW: '₩',    // South Korean Won
  TRY: '₺',    // Turkish Lira
  RUB: '₽',    // Russian Ruble
  BRL: 'R$',   // Brazilian Real
  ZAR: 'R',    // South African Rand
  THB: '฿',    // Thai Baht
  IDR: 'Rp',   // Indonesian Rupiah
  VND: '₫',    // Vietnamese Dong
  MYR: 'RM',   // Malaysian Ringgit
  PHP: '₱',    // Philippine Peso
};

const getCurrencySymbol = (currencyCode) => {
  // Try to find the symbol in the map; fallback to the code itself (e.g., "AED") if not found
  return currencyMap[currencyCode] || currencyCode || '$'; 
};

const DashboardLayout = ({ data }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Determine the currency symbol for the entire trip
  const currencyCode = data.tripOverview.currency;
  const currencySymbol = getCurrencySymbol(currencyCode);

  const menuItems = [
    { id: 'overview', label: 'Trip Overview', icon: LayoutDashboard },
    { id: 'itinerary', label: 'Daily Itinerary', icon: Map },
    { id: 'logistics', label: 'Logistics & Hotel', icon: Plane },
    { id: 'budget', label: 'Budget & Wallet', icon: Wallet },
    { id: 'preparation', label: 'Packing & Tasks', icon: ClipboardCheck },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <OverviewView data={data} />;
      // Pass currencySymbol to children
      case 'itinerary': return <ItineraryView days={data.dailyItinerary} currencySymbol={currencySymbol} />;
      case 'logistics': return <LogisticsView transport={data.mode_of_transport} hotel={data.hotel} currencySymbol={currencySymbol} />;
      case 'budget': return <BudgetView budget={data.budgetBreakdown} currencySymbol={currencySymbol} />;
      case 'preparation': return <PreparationView packing={data.packingList} checklist={data.preTripChecklist} />;
      default: return <OverviewView data={data} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-800">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 flex-col bg-white border-r border-slate-200 shadow-sm z-10">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Itneria
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">
            {data.tripOverview.destination}
          </p>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-700 shadow-sm ring-1 ring-indigo-200' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t border-slate-100">
            <div className="bg-slate-900 rounded-xl p-4 text-white">
                <p className="text-xs text-slate-400 uppercase font-bold mb-1">Total Budget</p>
                <p className="text-xl font-bold">{currencySymbol}{data.budgetBreakdown.totalBudget}</p>
            </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-white border-b border-slate-200 z-50 px-4 py-3 flex justify-between items-center">
        <span className="font-bold text-lg text-slate-800">TripDash</span>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 bg-slate-100 rounded-lg">
           {isMobileMenuOpen ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-full w-full pt-16 md:pt-0 scroll-smooth">
        <div className="max-w-5xl mx-auto p-6 lg:p-10 pb-20">
            {renderContent()}
        </div>
      </main>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="absolute right-0 h-full w-64 bg-white p-4 space-y-2">
                {menuItems.map((item) => (
                    <button
                    key={item.id}
                    onClick={() => { setActiveTab(item.id); setIsMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl ${
                        activeTab === item.id ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500'
                    }`}
                    >
                    <item.icon size={18} />
                    {item.label}
                    </button>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;