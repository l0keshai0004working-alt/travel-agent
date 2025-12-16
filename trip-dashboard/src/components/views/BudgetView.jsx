import React from 'react';
import { PieChart, TrendingUp, AlertCircle, Banknote, Plane } from 'lucide-react';

const BudgetView = ({ budget, currencySymbol }) => { // <-- Accept Prop
  const expenses = budget.expenses;
  const transportCost = expenses.Transport[0].total_cost; 
  const hotelCost = expenses.accommodation.total;
  
  const dailyTotal = expenses.dailyExpenses.reduce((acc, curr) => acc + curr.cost, 0);
  
  const totalSpent = parseFloat(budget.totalSpent);
  const totalBudget = parseFloat(budget.totalBudget);
  const remaining = parseFloat(budget.remainingBudget);
  const progress = (totalSpent / totalBudget) * 100;

  return (
    <div className="space-y-8">
      {/* Hero Budget Card */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 text-white shadow-xl">
         <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
                <p className="text-slate-400 font-medium mb-1">Total Budget</p>
                <h2 className="text-4xl md:text-5xl font-bold">{currencySymbol}{totalBudget.toLocaleString()}</h2>
            </div>
            <div className="text-right">
                 <p className="text-emerald-400 font-bold text-xl mb-1">{currencySymbol}{remaining.toLocaleString()} Left</p>
                 <p className="text-slate-400 text-sm">Remaining</p>
            </div>
         </div>
         
         <div className="mt-8">
            <div className="flex justify-between text-xs text-slate-400 mb-2">
                <span>0%</span>
                <span>{progress.toFixed(1)}% Spent</span>
            </div>
            <div className="w-full bg-slate-700/50 rounded-full h-4 overflow-hidden">
                <div 
                    className={`h-full rounded-full transition-all duration-1000 ${remaining < 0 ? 'bg-red-500' : 'bg-emerald-500'}`} 
                    style={{ width: `${Math.min(progress, 100)}%` }}
                ></div>
            </div>
         </div>
      </div>

      {/* Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Plane size={20}/></div>
                  <h3 className="font-bold text-slate-700">Transport</h3>
              </div>
              <p className="text-2xl font-bold text-slate-900">{currencySymbol}{transportCost}</p>
              <p className="text-xs text-slate-400 mt-1">{expenses.Transport[0].transport_name}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Banknote size={20}/></div>
                  <h3 className="font-bold text-slate-700">Accommodation</h3>
              </div>
              <p className="text-2xl font-bold text-slate-900">{currencySymbol}{hotelCost}</p>
              <p className="text-xs text-slate-400 mt-1">{expenses.accommodation.nights} Nights</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><TrendingUp size={20}/></div>
                  <h3 className="font-bold text-slate-700">Daily Expenses</h3>
              </div>
              <p className="text-2xl font-bold text-slate-900">{currencySymbol}{dailyTotal}</p>
              <p className="text-xs text-slate-400 mt-1">Activities, Food, Shopping</p>
          </div>
      </div>

      {/* Tips Section */}
      <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6">
          <h3 className="font-bold text-emerald-800 mb-4 flex items-center gap-2"><AlertCircle size={18}/> Smart Budget Tips</h3>
          <ul className="space-y-2">
              {budget.budgetTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-emerald-700 text-sm">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0"></span>
                      {tip}
                  </li>
              ))}
          </ul>
      </div>
    </div>
  );
};

export default BudgetView;