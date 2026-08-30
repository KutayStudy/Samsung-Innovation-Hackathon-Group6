export type ViewState = 'INITIAL' | 'LOADING' | 'RESULT';

export interface Activity {
  id: string;
  appName: string;
  duration: string;
  details: string;
}

export interface Trigger {
  context: string;
  action: string;
}

export interface ReflectionData {
  patterns: string[];
  triggers: Trigger[];
  reflections: string[];
}
