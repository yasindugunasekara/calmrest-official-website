import { useEffect, useState } from 'react';
import type { Room } from '../types';
import { API_BASE_URL, apiFetch } from '../lib/api';
import { roomSnapshot } from '../lib/roomSnapshot';

/** Shows the rooms known at build time, then the live catalogue. `rooms` is null while loading without either. */
export function useRooms(onLoad?: (rooms: Room[]) => void) {
  const [rooms, setRooms] = useState<Room[] | null>(roomSnapshot);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    apiFetch(`${API_BASE_URL}/rooms`)
      .then((response) => response.json())
      .then((data) => {
        if (!Array.isArray(data)) throw new Error();
        if (!current) return;
        setRooms(data);
        onLoad?.(data);
      })
      .catch(() => { if (current && !roomSnapshot()) { setRooms([]); setFailed(true); } });
    return () => { current = false; };
    // The catalogue loads once per page; onLoad only reports analytics.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { rooms, failed };
}
