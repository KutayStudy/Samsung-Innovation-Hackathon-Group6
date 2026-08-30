export type ViewState = 'INITIAL' | 'LOADING' | 'RESULT' | 'ERROR';

export interface Activity {
  id: string;
  app_name: string;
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
  not_inferred?: string;
}

export interface FollowupData {
  mirror: string[];
  closing_question?: string;
}
