import React, { useMemo } from 'react';
import type { Activity } from '../../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface HeroSectionProps {
  userName: string;
  onUserNameChange: (name: string) => void;
  activities: Activity[];
}

// Function to roughly parse duration string to minutes for the chart
const parseDurationToMinutes = (duration: string): number => {
  const lower = duration.toLowerCase();
  let minutes = 0;
  
  const saatMatch = lower.match(/(\d+)\s*saat/);
  if (saatMatch) {
    minutes += parseInt(saatMatch[1]) * 60;
  }
  
  const dkMatch = lower.match(/(\d+)\s*(dk|dakika)/);
  if (dkMatch) {
    minutes += parseInt(dkMatch[1]);
  }
  
  // If no units found but just a number, assume minutes
  if (minutes === 0) {
    const num = parseInt(lower);
    if (!isNaN(num)) minutes = num;
  }
  
  return minutes > 0 ? minutes : 1; // Default to 1 to show a slice if user typed something unparseable
};

// Expanded colors matching our design tokens for more variety
const COLORS = ['#336479', '#9dcde5', '#006689', '#c2e8ff', '#5b5f61', '#a7d8f0', '#71787c', '#004d68'];

export const HeroSection: React.FC<HeroSectionProps> = ({ userName, onUserNameChange, activities }) => {
  const chartData = useMemo(() => {
    const data = activities
      .filter(a => a.app_name.trim() !== '')
      .map(a => ({
        name: a.app_name,
        value: parseDurationToMinutes(a.duration),
        durationLabel: a.duration || 'Belirtilmedi'
      }));
    
    // If no valid data, provide a placeholder
    if (data.length === 0) {
      return [{ name: 'Veri bekleniyor...', value: 1, durationLabel: '' }];
    }
    return data;
  }, [activities]);

  const isEmpty = chartData.length === 1 && chartData[0].name === 'Veri bekleniyor...';

  const totalMinutes = useMemo(() => {
    return chartData.reduce((acc, curr) => acc + (isEmpty ? 0 : curr.value), 0);
  }, [chartData, isEmpty]);

  const formattedTotalTime = useMemo(() => {
    if (totalMinutes === 0) return '0 dk';
    const hours = Math.floor(totalMinutes / 60);
    const mins = totalMinutes % 60;
    if (hours > 0 && mins > 0) return `${hours}sa ${mins}dk`;
    if (hours > 0) return `${hours} saat`;
    return `${mins} dk`;
  }, [totalMinutes]);

  return (
    <>
      <div className="pt-xl pb-lg animate-[fade-in_0.6s_ease-out_forwards]">
        <h1 className="font-h1 text-[40px] leading-[48px] tracking-[-0.03em] text-on-surface mb-sm">
          Yansı
        </h1>
        <p className="font-body text-[18px] text-on-surface-variant max-w-[600px]">
          Sınav döneminde ekran alışkanlıklarını yargısızca yansıtan bir asistan.
        </p>
      </div>

      <div className="grid grid-cols-12 gap-gutter mb-xl">
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-md">
          <label className="font-section-title text-section-title text-on-surface" htmlFor="userName">
            Sana nasıl hitap edelim?
          </label>
          <div className="relative group">
            <input
              id="userName"
              type="text"
              placeholder="Adını yaz..."
              value={userName}
              onChange={(e) => onUserNameChange(e.target.value)}
              className={`w-full bg-secondary-container/30 text-on-surface font-body text-body py-md px-lg rounded-xl focus:outline-none focus:bg-surface-container-lowest focus:shadow-[0px_4px_24px_rgba(30,41,59,0.08)] transition-all duration-300 placeholder-on-surface-variant/50 ${
                userName.trim().length > 0 ? 'ring-2 ring-primary/40 border-primary/30' : ''
              }`}
            />
            <div
              className={`absolute inset-y-0 right-0 pr-lg flex items-center pointer-events-none transition-opacity ${
                userName.trim().length > 0 ? 'opacity-0' : 'opacity-0 group-focus-within:opacity-100'
              }`}
            >
              <span className="material-symbols-outlined text-primary text-[20px]">person</span>
            </div>
            <div
              className={`absolute inset-y-0 right-0 pr-lg flex items-center pointer-events-none transition-opacity duration-300 ${
                userName.trim().length > 0 ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
            </div>
          </div>
          <div className="mt-md rounded-xl bg-primary-container/20 p-lg relative overflow-hidden group hover:bg-primary-container/30 transition-colors duration-500">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all duration-700"></div>
            <p className="font-caption text-caption text-on-primary-container relative z-10 italic">
              "Farkındalık, yargılamadan izlemektir."
            </p>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 rounded-[2rem] bg-surface-container-lowest shadow-[0px_10px_40px_rgba(0,0,0,0.03)] overflow-hidden relative min-h-[200px] flex items-center justify-center p-xl">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed/20 via-surface-container-lowest to-tertiary-fixed/20 opacity-50"></div>
          
          <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-lg">
            
            <div className="relative w-full md:w-1/2 h-[220px]">
               {/* Center text for Total Time */}
               <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                 <span className="font-caption text-[11px] text-on-surface-variant uppercase tracking-wider">Toplam Süre</span>
                 <span className="font-h1 text-[22px] text-primary">{formattedTotalTime}</span>
               </div>
               
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                     <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={95}
                      paddingAngle={4}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={isEmpty ? '#e0e3e5' : COLORS[index % COLORS.length]} opacity={isEmpty ? 0.5 : 1} />
                      ))}
                    </Pie>
                    {!isEmpty && (
                      <Tooltip 
                        formatter={(_value: any, name: any, props: any) => [props.payload.durationLabel, name]}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0px 4px 20px rgba(0,0,0,0.08)' }}
                      />
                    )}
                  </PieChart>
               </ResponsiveContainer>
            </div>

            {/* Custom Legend */}
            <div className="w-full md:w-1/2 flex flex-col gap-sm max-h-[200px] overflow-y-auto pr-sm">
               {isEmpty ? (
                 <p className="text-on-surface-variant font-body text-[14px] text-center md:text-left opacity-70">
                   Aktivite ekledikçe grafiğiniz burada şekillenecektir.
                 </p>
               ) : (
                 chartData.map((entry, index) => {
                   const percentage = totalMinutes > 0 ? ((entry.value / totalMinutes) * 100).toFixed(0) : 0;
                   return (
                     <div key={index} className="flex items-center justify-between text-sm py-1 border-b border-surface-container-high last:border-0">
                       <div className="flex items-center gap-xs truncate pr-2">
                         <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                         <span className="font-body text-on-surface truncate text-[14px]">{entry.name}</span>
                       </div>
                       <span className="font-section-title text-[14px] text-primary shrink-0">%{percentage}</span>
                     </div>
                   );
                 })
               )}
            </div>

          </div>
        </div>
      </div>
    </>
  );
};
