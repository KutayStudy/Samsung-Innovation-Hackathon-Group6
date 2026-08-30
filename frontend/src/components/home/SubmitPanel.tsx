import React from 'react';

interface SubmitPanelProps {
  onAnalyze: () => void;
  isLoading: boolean;
}

export const SubmitPanel: React.FC<SubmitPanelProps> = ({ onAnalyze, isLoading }) => {
  return (
    <div className="col-span-12 lg:col-span-4">
      <div className="bg-primary rounded-[2rem] p-container-padding shadow-xl h-full flex flex-col justify-between relative overflow-hidden group">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary-fixed/20 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-inverse-primary/20 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-1000 delay-100"></div>
        
        <div className="relative z-10 mb-xl">
          <span className="material-symbols-outlined text-primary-fixed text-[48px] mb-md block">psychiatry</span>
          <h3 className="font-h1 text-h1 text-on-primary mb-sm leading-tight">Hazır mısın?</h3>
          <p className="font-body text-[16px] text-on-primary/80 leading-relaxed">
            Girdiğin verilerle dijital ayak izini inceleyip, daha dengeli bir yarın için yansıma oluşturacağız.
          </p>
        </div>
        
        <div className="relative z-10 w-full">
          <button
            onClick={onAnalyze}
            disabled={isLoading}
            className={`w-full bg-primary-container text-on-primary-container hover:bg-primary-fixed py-4 rounded-xl font-section-title text-[18px] shadow-[0px_8px_24px_rgba(0,0,0,0.1)] transition-all flex items-center justify-center group/btn disabled:opacity-70 disabled:cursor-not-allowed ${
              !isLoading ? 'hover:-translate-y-1 hover:shadow-[0px_12px_32px_rgba(0,0,0,0.15)]' : ''
            }`}
          >
            {isLoading ? (
              <>
                <span>Analiz Ediliyor...</span>
                <span className="material-symbols-outlined ml-sm animate-spin">sync</span>
              </>
            ) : (
              <>
                <span>Yansımayı Gör</span>
                <span className="material-symbols-outlined ml-sm transition-transform group-hover/btn:translate-x-1">arrow_forward</span>
              </>
            )}
          </button>
          <p className="font-caption text-caption text-on-primary/60 mt-md leading-relaxed">
            Girdiğin metin analiz için Google Gemini'ye gönderilir; tarafımızca saklanmaz.
          </p>
        </div>
      </div>
    </div>
  );
};
