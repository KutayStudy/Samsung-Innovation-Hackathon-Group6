import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { HeroSection } from './components/home/HeroSection';
import { ActivityForm } from './components/home/ActivityForm';
import { ContextInput } from './components/home/ContextInput';
import { SubmitPanel } from './components/home/SubmitPanel';
import { ReflectionResults } from './components/reflection/ReflectionResults';
import type { ViewState, Activity, ReflectionData } from './types';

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
  ]
};

function App() {
  const [viewState, setViewState] = useState<ViewState>('INITIAL');
  
  // State for Inputs
  const [userName, setUserName] = useState('');
  const [activities, setActivities] = useState<Activity[]>([
    { id: '1', appName: '', duration: '', details: '' }
  ]);
  const [dailyContext, setDailyContext] = useState('');
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);

  const handleAddActivity = () => {
    const newId = Date.now().toString();
    setActivities(prev => [...prev, { id: newId, appName: '', duration: '', details: '' }]);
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
    setSelectedMoods(prev => {
      const isSelected = prev.includes(mood);
      const newMoods = isSelected ? prev.filter(m => m !== mood) : [...prev, mood];
      
      // Update the textarea with the newly selected mood for UX
      if (!isSelected && !dailyContext.includes(mood)) {
        setDailyContext(curr => curr ? `${curr}, ${mood}` : mood);
      }
      return newMoods;
    });
  };

  const handleAnalyze = () => {
    setViewState('LOADING');
    // Simulate network request
    setTimeout(() => {
      setViewState('RESULT');
    }, 2000);
  };

  const handleReset = () => {
    setViewState('INITIAL');
    setUserName('');
    setActivities([{ id: '1', appName: '', duration: '', details: '' }]);
    setDailyContext('');
    setSelectedMoods([]);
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
                data={MOCK_RESULT}
                onReset={handleReset}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
