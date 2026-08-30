import type { Activity, ReflectionData, FollowupData } from '../types';

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:8000';

// Backend sozlesmesi tamamen snake_case. Activity.id sadece UI icin, gonderilmez.
export async function fetchReflection(
  activities: Activity[],
  dailyContext: string,
): Promise<ReflectionData> {
  const body = {
    activities: activities
      .filter((a) => a.app_name.trim() !== '')
      .map((a) => ({
        app_name: a.app_name.trim(),
        duration: a.duration.trim(),
        details: a.details.trim(),
      })),
    day_context: dailyContext.trim(),
  };

  const res = await fetch(`${API_BASE}/reflect`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`Reflect API ${res.status}`);
  }

  return (await res.json()) as ReflectionData;
}

export async function fetchFollowup(
  activities: Activity[],
  dailyContext: string,
  answers: { question: string; answer: string }[],
): Promise<FollowupData> {
  const body = {
    activities: activities
      .filter((a) => a.app_name.trim() !== '')
      .map((a) => ({
        app_name: a.app_name.trim(),
        duration: a.duration.trim(),
        details: a.details.trim(),
      })),
    day_context: dailyContext.trim(),
    answers,
  };

  const res = await fetch(`${API_BASE}/reflect/followup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`Followup API ${res.status}`);
  }

  return (await res.json()) as FollowupData;
}
