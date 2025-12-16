import React, { useState, useEffect } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import DashboardLayout from './components/DashboardLayout';

const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadItinerary = async () => {
      const params = new URLSearchParams(window.location.search);
      // Default to the flight user for demo
      const userId = params.get('user') || '202511271227231430530'; 
      const jsonUrl = `https://raw.githubusercontent.com/l0keshai0004-beep/jsons/refs/heads/main/${userId}.json`;

      try {
        const res = await fetch(jsonUrl);
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const jsonData = await res.json();
        setData(jsonData);
      } catch (err) {
        console.error('Error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadItinerary();
  }, []);

  if (loading) return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-50">
      <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
      <p className="mt-4 text-slate-500 font-medium animate-pulse">Loading Itinerary...</p>
    </div>
  );

  if (error) return (
    <div className="h-screen w-full flex items-center justify-center bg-slate-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-red-100 max-w-md text-center">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-slate-800">Connection Failed</h2>
        <p className="text-slate-500 mt-2">{error}</p>
      </div>
    </div>
  );

  return <DashboardLayout data={data} />;
};

export default App;