import { useEffect, useLayoutEffect } from 'react';

/** useLayoutEffect without React's warning while pages are rendered to HTML at build time. */
export const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
