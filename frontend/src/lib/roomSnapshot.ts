import type { Room } from '../types';

let rooms: Room[] | null | undefined;

/** The rooms as they were when the site was built, so guests see them at once while the live list loads. */
export function roomSnapshot() {
  if (rooms === undefined) {
    try {
      rooms = JSON.parse(document.getElementById('room-data')?.textContent || 'null') as Room[] | null;
    } catch {
      rooms = null;
    }
  }
  return rooms;
}

/** Used while pages are rendered to HTML at build time, where there is no document. */
export function setRoomSnapshot(value: Room[] | null) {
  rooms = value;
}
