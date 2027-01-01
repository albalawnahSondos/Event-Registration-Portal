import { useSyncExternalStore } from 'react';
import seed from './EventData.json';

const KEY = 'event-registration-portal-data';
type EventData = typeof seed;

const listeners = new Set<() => void>();
let lastText: string | null = null;
let lastData: EventData = seed;
let storageBlocked: boolean = false;

function save(data: EventData) {
  lastData = data;
  lastText = JSON.stringify(data);
  try {
    localStorage.setItem(KEY, lastText);
  } catch {
    storageBlocked = true;
  }
}

export function loadEventData(): EventData {
  if (storageBlocked) return lastData;
  try {
    const textFromStorage = localStorage.getItem(KEY);
    if (textFromStorage && textFromStorage === lastText) return lastData;

    const data = JSON.parse(textFromStorage ?? 'null') as EventData | null;
    const isValid =
      data &&
      Array.isArray(data.ticketTypes) &&
      Array.isArray(data.workshops) &&
      data.workshops.every(
        (w) => Number.isInteger(w.availableSeats) && w.availableSeats >= 0,
      );

    if (isValid) {
      lastText = textFromStorage;
      lastData = data;
    } else {
      save(seed);
    }
  } catch {
    save(seed);
  }
  return lastData;
}

export function bookWorkshops(ids: string[]): boolean {
  const data = structuredClone(loadEventData());

  for (const id of ids) {
    const workshop = data.workshops.find((w) => String(w.id) === id);
    if (!workshop || workshop.availableSeats <= 0) return false;
    workshop.availableSeats -= 1;
  }

  save(data);
  listeners.forEach((notify) => notify());
  return true;
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

export const useEventData = () => useSyncExternalStore(subscribe, loadEventData);
