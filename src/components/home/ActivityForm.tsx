import React from 'react';
import type { Activity } from '../../types';
import { ActivityRow } from './ActivityRow';

interface ActivityFormProps {
  activities: Activity[];
  onAddActivity: () => void;
  onUpdateActivity: (id: string, field: keyof Activity, value: string) => void;
  onRemoveActivity: (id: string) => void;
}

export const ActivityForm: React.FC<ActivityFormProps> = ({
  activities,
  onAddActivity,
  onUpdateActivity,
  onRemoveActivity,
}) => {
  return (
    <div className="bg-surface-container-lowest rounded-[2rem] p-container-padding shadow-[0px_8px_32px_rgba(0,0,0,0.02)] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-2 h-full bg-primary-fixed"></div>
      <div className="flex items-end justify-between mb-xl">
        <div>
          <h2 className="font-section-title text-[24px] leading-[32px] text-on-surface mb-xs">
            Bugün hangi uygulamalardaydın?
          </h2>
          <p className="font-body text-body text-on-surface-variant">
            Zamanını nerelere ayırdığını objektifçe not edelim.
          </p>
        </div>
      </div>
      <div className="space-y-md">
        {activities.map((activity) => (
          <ActivityRow
            key={activity.id}
            activity={activity}
            onChange={onUpdateActivity}
            onRemove={onRemoveActivity}
          />
        ))}
      </div>
      <button
        onClick={onAddActivity}
        className="mt-lg flex items-center justify-center w-full py-md rounded-xl bg-transparent text-primary font-body text-[16px] font-semibold hover:bg-primary-container/10 transition-colors border border-dashed border-primary/30"
      >
        <span className="material-symbols-outlined mr-sm">add</span>
        Başka Bir Aktivite Ekle
      </button>
    </div>
  );
};
