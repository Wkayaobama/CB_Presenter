import React from 'react';
import { INFOGRAPHIC_STRATEGY, INFOGRAPHIC_ROI } from '../constants';
import { ArrowRight, CheckCircle2, AlertTriangle, ShieldCheck, Zap } from 'lucide-react';

interface Props {
  id: string;
}

export const InfographicView: React.FC<Props> = ({ id }) => {
  if (id === 'STRATEGY') {
    const data = INFOGRAPHIC_STRATEGY;
    const keys = Object.keys(data.Custom_Synchronization);

    return (
      <div className="w-full h-full overflow-y-auto pr-2 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Custom */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
            <h3 className="text-xl font-serif text-mckinsey-blue font-bold mb-4 flex items-center gap-2">
              <AlertTriangle className="text-red-500 w-6 h-6" />
              Custom Synchronization
            </h3>
            <div className="space-y-4">
              {keys.map((key) => (
                <div key={key} className="border-b border-gray-100 pb-2 last:border-0">
                  <span className="text-xs uppercase tracking-wider text-gray-400 font-bold block mb-1">{key}</span>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {data.Custom_Synchronization[key]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Platform */}
          <div className="bg-mckinsey-blue text-white rounded-lg shadow-xl p-6 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-mckinsey-accent"></div>
             <h3 className="text-xl font-serif text-white font-bold mb-4 flex items-center gap-2">
              <ShieldCheck className="text-mckinsey-accent w-6 h-6" />
              API-Led Platform (MuleSoft)
            </h3>
            <div className="space-y-4">
              {keys.map((key) => (
                <div key={key} className="border-b border-gray-700 pb-2 last:border-0">
                  <span className="text-xs uppercase tracking-wider text-mckinsey-accent font-bold block mb-1">{key}</span>
                  <p className="text-gray-200 text-sm leading-relaxed">
                    {data.API_Led_Platform_MuleSoft[key]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'ROI_TABLE') {
    const data = INFOGRAPHIC_ROI;
    return (
      <div className="w-full h-full overflow-y-auto pr-2 pb-20">
         <div className="space-y-4">
           {data.Foundational_Flaw.map((item, idx) => (
             <div key={idx} className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow">
               <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-3">
                 <h4 className="font-serif font-bold text-mckinsey-blue text-lg flex items-center gap-2">
                    <span className="bg-gray-100 text-gray-600 w-6 h-6 rounded-full flex items-center justify-center text-xs">{idx + 1}</span>
                    {item.Fallacy_Pattern}
                 </h4>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                 <div className="p-3 bg-red-50 rounded border-l-4 border-red-400">
                    <span className="block text-xs font-bold text-red-800 uppercase mb-1">Impact</span>
                    {item.Impact}
                 </div>
                 
                 <div className="p-3 bg-gray-50 rounded border-l-4 border-gray-400">
                    <span className="block text-xs font-bold text-gray-800 uppercase mb-1">Custom Fix</span>
                    {item.Custom_Fix}
                 </div>

                 <div className="p-3 bg-blue-50 rounded border-l-4 border-mckinsey-accent">
                    <span className="block text-xs font-bold text-mckinsey-blue uppercase mb-1 flex items-center gap-1">
                      <Zap className="w-3 h-3" /> Value Driver
                    </span>
                    {item.Platform_Value_Driver}
                 </div>
               </div>
             </div>
           ))}
         </div>
      </div>
    );
  }

  return null;
};
