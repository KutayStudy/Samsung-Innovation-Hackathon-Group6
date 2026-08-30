import React from 'react';
import type { Activity } from '../../types';

interface ActivityRowProps {
  activity: Activity;
  onChange: (id: string, field: keyof Activity, value: string) => void;
  onRemove: (id: string) => void;
}

export const ActivityRow: React.FC<ActivityRowProps> = ({ activity, onChange, onRemove }) => {
  return (
    <div className="group bg-background rounded-2xl p-lg transition-all duration-300 hover:shadow-[0px_10px_30px_rgba(30,41,59,0.05)] hover:bg-surface-container-lowest animate-[fade-in_0.4s_ease-out_forwards]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-md relative">
        <button
          type="button"
          onClick={() => onRemove(activity.id)}
          className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-error/10 hover:text-error z-10"
        >
          <span className="material-symbols-outlined text-[14px]">close</span>
        </button>
        <div className="col-span-1 md:col-span-3">
          <label className="block font-caption text-[11px] uppercase tracking-wider text-on-surface-variant mb-xs ml-sm">
            Uygulama Adı
          </label>
          <input
            type="text"
            placeholder="Örn: Instagram"
            value={activity.app_name}
            onChange={(e) => onChange(activity.id, 'app_name', e.target.value)}
            className="w-full bg-surface-container-low text-on-surface font-body text-body py-sm px-md rounded-lg focus:outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/30 transition-all"
          />
        </div>
        <div className="col-span-1 md:col-span-3">
          <label className="block font-caption text-[11px] uppercase tracking-wider text-on-surface-variant mb-xs ml-sm">
            Harcanan Süre
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Örn: 45 dk"
              value={activity.duration}
              onChange={(e) => onChange(activity.id, 'duration', e.target.value)}
              className="w-full bg-surface-container-low text-on-surface font-body text-body py-sm px-md pl-10 rounded-lg focus:outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/30 transition-all"
            />
            <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-on-surface-variant/50 text-[18px]">
              schedule
            </span>
          </div>
        </div>
        <div className="col-span-1 md:col-span-6">
          <label className="block font-caption text-[11px] uppercase tracking-wider text-on-surface-variant mb-xs ml-sm">
            Ne Yaptın? <span className="text-[10px] normal-case opacity-70">(Opsiyonel)</span>
          </label>
          <input
            type="text"
            placeholder="Sadece kaydırdım, araştırma yaptım, sohbet ettim..."
            value={activity.details}
            onChange={(e) => onChange(activity.id, 'details', e.target.value)}
            className="w-full bg-surface-container-low text-on-surface font-body text-body py-sm px-md rounded-lg focus:outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/30 transition-all"
          />
        </div>
      </div>
    </div>
  );
};
