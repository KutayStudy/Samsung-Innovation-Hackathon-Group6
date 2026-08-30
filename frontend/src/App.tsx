import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { HeroSection } from './components/home/HeroSection';
import { ActivityForm } from './components/home/ActivityForm';
import { ContextInput } from './components/home/ContextInput';
import { SubmitPanel } from './components/home/SubmitPanel';
import { ReflectionResults } from './components/reflection/ReflectionResults';
import { fetchReflection, fetchFollowup } from './api/reflect';
import type { ViewState, Activity, ReflectionData, FollowupData } from './types';

// Mock Data
const MOCK_RESULT: ReflectionData = {
  patterns: [
    "Sabah saatlerinde sosyal medya kullanımı yoğunlaşıyor, bu da güne odaklanmayı zorlaştırıyor olabilir.",
    "Öğleden sonra gelen bildirimler, derin çalışma seanslarını kesintiye uğratıyor.",
    "Akşam yatmadan önceki ekran süresi, uyku kaliteni etkiliyor gibi görünüyor."
  ],
  triggers: [
    { context: "Stresli anlar", action: "Haber akışında kaybolma" },
    { context: "Yorgunluk", action: "Pasif video izleme" }
  ],
  reflections: [
    "Bu alışkanlıkları değiştirmek için bugün atabileceğin en küçük, en kolay adım ne olurdu?",
    "Ekransız geçirdiğin 10 dakika sana ne hissettirirdi?"
  ],
  not_inferred: "Uygulamaları günün hangi saatinde açtığın belli olmadığı için zamana dayalı bir örüntüden söz etmedim."
};

function App() {
  const [viewState, setViewState] = useState<ViewState>('INITIAL');
  const [result, setResult] = useState<ReflectionData>(MOCK_RESULT);

  // State for Inputs
  const [userName, setUserName] = useState('');
  const [activities, setActivities] = useState<Activity[]>([
    { id: '1', app_name: '', duration: '', details: '' }
  ]);
  const [dailyContext, setDailyContext] = useState('');
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [followup, setFollowup] = useState<FollowupData | null>(null);
  const [followupLoading, setFollowupLoading] = useState(false);
  const [followupError, setFollowupError] = useState(false);

  const handleAddActivity = () => {
    const newId = Date.now().toString();
    setActivities(prev => [...prev, { id: newId, app_name: '', duration: '', details: '' }]);
  };

  const handleUpdateActivity = (id: string, field: keyof Activity, value: string) => {
    setActivities(prev => 
      prev.map(act => act.id === id ? { ...act, [field]: value } : act)
    );
  };

  const handleRemoveActivity = (id: string) => {
    setActivities(prev => prev.filter(act => act.id !== id));
  };

  const handleToggleMood = (mood: string) => {
    const isSelected = selectedMoods.includes(mood);
    setSelectedMoods(isSelected ? selectedMoods.filter(m => m !== mood) : [...selectedMoods, mood]);

    // Add the mood to the textarea only when newly selected and not already present
    if (!isSelected && !dailyContext.includes(mood)) {
      setDailyContext(dailyContext ? `${dailyContext}, ${mood}` : mood);
    }
  };

  const handleAnalyze = async () => {
    setViewState('LOADING');
    try {
      const res = await fetchReflection(activities, dailyContext);
      setResult(res);
      setAnswers(Array(res.reflections.length).fill(''));
      setFollowup(null);
      setFollowupError(false);
      setViewState('RESULT');
    } catch (err) {
      console.error('Reflect API hatasi:', err);
      setViewState('ERROR');
    }
  };

  const handleReset = () => {
    setViewState('INITIAL');
    setUserName('');
    setActivities([{ id: '1', app_name: '', duration: '', details: '' }]);
    setDailyContext('');
    setSelectedMoods([]);
    setAnswers([]);
    setFollowup(null);
    setFollowupLoading(false);
    setFollowupError(false);
  };

  const handleFollowup = async () => {
    setFollowupLoading(true);
    setFollowupError(false);
    try {
      const pairs = result.reflections
        .map((q, i) => ({ question: q, answer: (answers[i] ?? '').trim() }))
        .filter(p => p.answer !== '');
      setFollowup(await fetchFollowup(activities, dailyContext, pairs));
    } catch (e) {
      console.error(e);
      setFollowupError(true);
    }
    setFollowupLoading(false);
  };

  return (
    <div className="bg-background font-body text-on-surface antialiased min-h-screen">
      <Sidebar viewState={viewState} onNavigate={setViewState} />
      <div className="pl-72">
        <Header />
        
        <main className="relative pt-16 min-h-screen bg-background flex flex-col">
          {(viewState === 'INITIAL' || viewState === 'LOADING') && (
            <div className="flex flex-col w-full px-container-padding max-w-[1100px] mx-auto pb-xl">
              <HeroSection userName={userName} onUserNameChange={setUserName} activities={activities} />
              
              <div className="flex flex-col gap-xl">
                <ActivityForm 
                  activities={activities}
                  onAddActivity={handleAddActivity}
                  onUpdateActivity={handleUpdateActivity}
                  onRemoveActivity={handleRemoveActivity}
                />
                
                <div className="grid grid-cols-12 gap-gutter">
                  <ContextInput 
                    dailyContext={dailyContext}
                    onContextChange={setDailyContext}
                    selectedMoods={selectedMoods}
                    onToggleMood={handleToggleMood}
                  />
                  
                  <SubmitPanel 
                    onAnalyze={handleAnalyze} 
                    isLoading={viewState === 'LOADING'} 
                  />
                </div>
              </div>
            </div>
          )}

          {viewState === 'RESULT' && (
            <div className="flex flex-col w-full h-full px-container-padding gap-xl max-w-[1100px] mx-auto pb-xl">
              <ReflectionResults
                userName={userName}
                data={result}
                answers={answers}
                onAnswerChange={(index, val) => {
                  const newAnswers = [...answers];
                  newAnswers[index] = val;
                  setAnswers(newAnswers);
                }}
                followup={followup}
                followupLoading={followupLoading}
                followupError={followupError}
                onFollowup={handleFollowup}
                onReset={handleReset}
              />
            </div>
          )}

          {viewState === 'ERROR' && (
            <div className="flex flex-1 items-center justify-center px-container-padding">
              <div className="max-w-[440px] w-full bg-surface-container-lowest rounded-[20px] p-[32px] shadow-sm flex flex-col items-center text-center gap-md">
                <div className="w-12 h-12 rounded-full bg-error-container/50 flex items-center justify-center">
                  <span className="material-symbols-outlined text-error text-[24px]">cloud_off</span>
                </div>
                <h2 className="font-section-title text-section-title text-on-surface">Yapay zekâya mesaj iletilemedi</h2>
                <p className="font-body text-body text-on-surface-variant">
                  Lütfen sayfayı yenileyip tekrar deneyin.
                </p>
                <button
                  onClick={handleAnalyze}
                  className="mt-sm px-xl py-md rounded-full bg-primary-container text-on-primary-container font-body text-body font-semibold hover:bg-primary-fixed transition-all"
                >
                  Tekrar Dene
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
