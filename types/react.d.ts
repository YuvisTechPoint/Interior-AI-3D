import * as React from 'react';

declare module 'react' {
  export = React;
  export as namespace React;
  
  export interface RefObject<T> {
    readonly current: T | null;
  }
  
  export function useState<T>(initialState: T | (() => T)): [T, (newState: T | ((prevState: T) => T)) => void];
  export function useEffect(effect: () => void | (() => void), deps?: ReadonlyArray<any>): void;
  export function useRef<T = any>(): { current: T | null };
  export function useRef<T = any>(initialValue: T): { current: T };
  export const useCallback: any;
  export const useMemo: any;
  export const useContext: any;
  export const useReducer: any;
  export const useLayoutEffect: any;
  export const useImperativeHandle: any;
  export const useDebugValue: any;
  export const useId: any;
} 