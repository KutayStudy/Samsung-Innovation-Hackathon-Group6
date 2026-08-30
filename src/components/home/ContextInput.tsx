import React from 'react';

interface ContextInputProps {
  dailyContext: string;
  onContextChange: (val: string) => void;
  selectedMoods: string[];
  onToggleMood: (mood: string) => void;
}

export const ContextInput: React.FC<ContextInputProps> = ({
  dailyContext,
  onContextChange,
  selectedMoods,
  onToggleMood,
}) => {
  const MOODS = ['Yorucu', 'Sakin', 'Üretken', 'Stresli'];

  return (
    <div className="col-span-12 lg:col-span-8">
      <div className="bg-surface-container-lowest rounded-[2rem] p-container-padding shadow-[0px_10px_40px_rgba(0,0,0,0.03)] h-full flex flex-col">
        <div className="flex items-center gap-sm mb-lg">
          <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-on-tertiary-container text-[20px]">wb_sunny</span>
          </div>
          <h2 className="font-section-title text-[22px] text-on-surface">Günün Özeti</h2>
        </div>
        <label className="font-body text-body text-on-surface-variant mb-md block" htmlFor="dailyContext">
          Bugün senin için önemli, yorucu veya farklı bir şey oldu mu? (Duygu durumun ekran süreni etkiler.)
        </label>
        <textarea
          id="dailyContext"
          rows={4}
          placeholder="Bugün işte biraz stresliydim, o yüzden sosyal medyada daha çok vakit geçirdim..."
          value={dailyContext}
          onChange={(e) => onContextChange(e.target.value)}
          className="w-full flex-1 bg-background text-on-surface font-body text-body p-lg rounded-xl resize-none focus:outline-none focus:bg-surface-container-lowest focus:shadow-[0px_4px_24px_rgba(30,41,59,0.06)] transition-all placeholder-on-surface-variant/40"
        ></textarea>
        <div className="flex flex-wrap gap-sm mt-md">
          {MOODS.map((mood) => {
            const isSelected = selectedMoods.includes(mood);
            return (
              <button
                key={mood}
                onClick={() => onToggleMood(mood)}
                className={`px-md py-xs rounded-full font-caption text-caption transition-colors ${
                  isSelected
                    ? 'bg-primary-container text-on-primary-container'
                    : 'bg-secondary-container/50 text-on-secondary-container hover:bg-secondary-container'
                }`}
              >
                {mood}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
