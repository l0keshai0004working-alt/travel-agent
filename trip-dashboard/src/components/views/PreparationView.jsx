import React from 'react';
import { CheckSquare, Briefcase, ChevronRight } from 'lucide-react';

const PreparationView = ({ packing, checklist }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      
      {/* Packing Lists */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Briefcase className="text-indigo-600"/> Packing Lists
        </h2>
        
        <div className="space-y-4">
            {Object.entries(packing).map(([category, items]) => (
                <div key={category} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                    <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 font-bold text-slate-700">
                        {category}
                    </div>
                    <ul className="p-4 space-y-2">
                        {items.map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                                <div className="w-4 h-4 rounded border border-slate-300 flex-shrink-0"></div>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
      </div>

      {/* Pre-trip Checklist */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <CheckSquare className="text-indigo-600"/> Pre-Trip Tasks
        </h2>
        
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
                {checklist.map((task, i) => (
                    <div key={i} className="p-4 hover:bg-slate-50 transition-colors flex gap-4">
                        <input type="checkbox" className="mt-1 w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
                        <div>
                            <p className={`text-sm font-medium ${task.priority === 'High' ? 'text-slate-900' : 'text-slate-700'}`}>
                                {task.task}
                            </p>
                            <span className={`text-[10px] uppercase font-bold tracking-wider mt-1 inline-block px-2 py-0.5 rounded
                                ${task.priority === 'High' ? 'bg-red-50 text-red-600' : 
                                  task.priority === 'Medium' ? 'bg-amber-50 text-amber-600' : 
                                  'bg-green-50 text-green-600'}`}>
                                {task.priority} Priority
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

    </div>
  );
};

export default PreparationView;