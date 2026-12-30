import type { RecentDogRecord, SajuReport } from '../types/saju';

export const RECENT_DOGS_STORAGE_KEY = 'paw_and_fortune_recent_dogs_v1';
export const MAX_RECENT_DOGS = 5;

export function buildRecentRecord(report: SajuReport, nowIso: string = new Date().toISOString()): RecentDogRecord {
  return {
    id: report.id,
    viewedAt: nowIso,
    profile: { ...report.profile },
    dominantElement: report.dominantElement,
    oneLineTitle: report.oneLineTitle,
    breedDisplay: report.breedDisplay,
  };
}

export function upsertRecentDogList(
  current: RecentDogRecord[],
  nextRecord: RecentDogRecord,
  limit: number = MAX_RECENT_DOGS
): RecentDogRecord[] {
  const filtered = current.filter((item) => item.id !== nextRecord.id);
  return [nextRecord, ...filtered].slice(0, limit);
}

export function removeRecentDogFromList(current: RecentDogRecord[], id: string): RecentDogRecord[] {
  return current.filter((item) => item.id !== id);
}

export function loadRecentDogs(): RecentDogRecord[] {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(RECENT_DOGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_RECENT_DOGS);
  } catch {
    return [];
  }
}

export function saveRecentDogs(records: RecentDogRecord[]): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(
      RECENT_DOGS_STORAGE_KEY,
      JSON.stringify(records.slice(0, MAX_RECENT_DOGS))
    );
  } catch {
    // Ignore storage quota issues cleanly
  }
}

export function clearRecentDogs(): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.removeItem(RECENT_DOGS_STORAGE_KEY);
  } catch {
    // Ignore storage access issues cleanly
  }
}
