import React from 'react';
import type { ReflectionData, FollowupData } from '../../types';

interface ReflectionResultsProps {
  userName: string;
  data: ReflectionData;
  answers: string[];
  onAnswerChange: (index: number, val: string) => void;
  followup: FollowupData | null;
  followupLoading: boolean;
  followupError: boolean;
  onFollowup: () => void;
  onReset: () => void;
}

export const ReflectionResults: React.FC<ReflectionResultsProps> = ({
  userName, data, answers, onAnswerChange, followup, followupLoading, followupError, onFollowup, onReset
}) => {
  const followupRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  React.useEffect(() => {
    if (followup) {
      followupRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [followup]);

  return (
    <div className="flex flex-col w-full h-full pb-xl gap-xl max-w-[1100px] mx-auto animate-[fade-in_0.6s_ease-out_forwards]">

      {/* Welcome Card */}
      <div className="bg-primary-container rounded-[20px] p-[32px] shadow-sm relative overflow-hidden mt-xl">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-tertiary/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col gap-sm">
          <h1 className="font-h1 text-h1 text-on-primary-container">
            Hi {userName.trim() || 'there'}, here's a look at your day
          </h1>
          <p className="font-body text-body text-on-primary-container/80">
            Thanks for taking this moment. Here's a short reflection on today.
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-xl w-full">
        {/* Habit Patterns Card */}
        <div className="bg-surface-container-lowest rounded-[20px] p-[32px] shadow-[0px_10px_30px_rgba(30,41,59,0.04)] flex flex-col gap-lg h-full transition-transform duration-300 hover:-translate-y-1">
          <div className="flex items-center gap-md pb-md relative">
            <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-[24px]">search</span>
            </div>
            <h2 className="font-section-title text-section-title text-on-surface">Patterns</h2>
            <div className="absolute bottom-0 left-0 w-12 h-[2px] bg-primary/20"></div>
          </div>
          <ul className="flex flex-col gap-md">
            {data.patterns.map((pattern, index) => (
              <li key={index} className="flex items-start gap-md group">
                <div className="mt-1 w-2 h-2 rounded-full bg-primary group-hover:scale-150 transition-transform"></div>
                <p className="font-body text-body text-on-surface-variant leading-relaxed">{pattern}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Possible Triggers Card */}
        <div className="bg-surface-container-lowest rounded-[20px] p-[32px] shadow-[0px_10px_30px_rgba(30,41,59,0.04)] flex flex-col gap-lg h-full transition-transform duration-300 hover:-translate-y-1">
          <div className="flex items-center gap-md pb-md relative">
            <div className="w-12 h-12 rounded-full bg-error-container/50 flex items-center justify-center">
              <span className="material-symbols-outlined text-error text-[24px]">bolt</span>
            </div>
            <h2 className="font-section-title text-section-title text-on-surface">Possible Triggers</h2>
            <div className="absolute bottom-0 left-0 w-12 h-[2px] bg-error/20"></div>
          </div>
          <div className="flex flex-col gap-md">
            {data.triggers.length === 0 ? (
              <div className="p-4 bg-surface rounded-xl flex items-start gap-md">
                <span className="material-symbols-outlined text-on-surface-variant/50 mt-1 shrink-0 text-[20px]">do_not_disturb_on</span>
                <p className="font-body text-body text-on-surface-variant leading-relaxed">
                  Today's data doesn't clearly point to a trigger, so none is suggested here.
                </p>
              </div>
            ) : (
              data.triggers.map((trigger, index) => (
                <div key={index} className="p-4 bg-surface rounded-xl flex items-start gap-md group hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-error/60 mt-1 shrink-0 text-[20px]">psychology</span>
                  <p className="font-body text-body text-on-surface leading-relaxed">
                    When <span className="font-semibold">{trigger.context}</span>, you often find yourself <span className="font-semibold text-error/80">{trigger.action}</span>.
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* What the assistant deliberately did not infer */}
      {data.not_inferred && data.not_inferred.trim() && (
        <div className="flex items-start gap-md px-lg py-md rounded-xl bg-surface-container-low/60 border border-outline-variant/40">
          <span className="material-symbols-outlined text-on-surface-variant/70 text-[18px] mt-0.5 shrink-0">visibility_off</span>
          <p className="font-caption text-caption text-on-surface-variant leading-relaxed">
            <span className="font-semibold">What I deliberately didn't infer:</span> {data.not_inferred}
          </p>
        </div>
      )}

      {/* Reflection Questions Card */}
      <div className="bg-primary-container rounded-[20px] p-[32px] shadow-sm relative overflow-hidden mt-md">
        <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-white/20 to-transparent pointer-events-none"></div>
        <div className="flex flex-col gap-lg relative z-10">
          <div className="flex items-center gap-md pb-xs">
            <span className="material-symbols-outlined text-on-primary-container text-[28px]">psychiatry</span>
            <h2 className="font-section-title text-section-title text-on-primary-container">Reflection Questions</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-md w-full">
            {data.reflections.map((reflection, index) => (
              <div key={index} className="bg-surface-container-lowest/80 backdrop-blur-sm p-lg rounded-xl flex flex-col gap-md">
                <div className="flex gap-md items-start">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="font-body text-primary font-semibold">{index + 1}</span>
                  </div>
                  <p className="font-body text-body text-on-surface-variant leading-relaxed pt-1">
                    {reflection}
                  </p>
                </div>
                <textarea
                  rows={2}
                  placeholder="Write your answer here..."
                  value={answers[index] || ''}
                  onChange={(e) => onAnswerChange(index, e.target.value)}
                  disabled={followupLoading || followup !== null}
                  className="w-full bg-surface rounded-lg p-3 font-body text-sm text-on-surface-variant border border-outline-variant/30 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50 resize-none transition-all disabled:opacity-60"
                />
              </div>
            ))}
          </div>

          {!followup && (
            <div className="flex flex-col items-end gap-xs mt-sm">
              {followupError && (
                <p className="font-caption text-caption text-error">
                  Couldn't reach the AI, please try again.
                </p>
              )}
              <button
                onClick={onFollowup}
                disabled={followupLoading || answers.every(a => !a.trim())}
                className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-body text-sm font-semibold shadow-sm hover:shadow-md hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {followupLoading && <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>}
                {followupError ? 'Try Again' : 'Reflect My Answers'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Follow-up Mirroring Card */}
      {followup && (
        <div ref={followupRef} className="bg-tertiary-container rounded-[20px] p-[32px] shadow-sm relative overflow-hidden mt-md animate-[fade-in_0.6s_ease-out_forwards]">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-tertiary/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 flex flex-col gap-xl">
            <div className="flex flex-col gap-md">
              <div className="flex items-center gap-md pb-xs">
                <span className="material-symbols-outlined text-on-tertiary-container text-[28px]">self_improvement</span>
                <h2 className="font-section-title text-section-title text-on-tertiary-container">Reflected Back to You</h2>
              </div>
              <div className="flex flex-col gap-sm">
                {followup.mirror.map((m, i) => (
                  <p key={i} className="font-body text-body text-on-tertiary-container/90 leading-relaxed">
                    {m}
                  </p>
                ))}
              </div>
            </div>

            {followup.closing_question && followup.closing_question.trim() && (
              <div className="bg-surface-container-lowest/80 backdrop-blur-sm p-lg rounded-xl border-l-4 border-tertiary/40">
                <p className="font-caption text-[11px] uppercase tracking-wider text-on-tertiary-container/70 mb-xs">Take this with you</p>
                <p className="font-section-title text-section-title text-on-surface leading-relaxed">
                  {followup.closing_question}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Reset Button (Bottom Center) */}
      <div className="flex justify-center w-full mt-lg">
        <button
          onClick={onReset}
          className="px-xl py-lg rounded-full bg-surface-container-high text-primary font-body text-body font-semibold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-center gap-sm group"
        >
          <span className="material-symbols-outlined text-[20px] group-hover:rotate-180 transition-transform duration-500">refresh</span>
          <span>Reflect on a New Day</span>
        </button>
      </div>

      <p className="font-caption text-caption text-on-surface-variant/70 text-center max-w-[560px] mx-auto mt-sm">
        This reflection was generated by an AI and may be wrong. It is not a
        medical or psychological assessment; it's a hackathon prototype.
      </p>

    </div>
  );
};
