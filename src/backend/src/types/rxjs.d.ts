declare module 'rxjs' {
  export class Observable<T> {
    constructor(subscribe?: (observer: unknown) => unknown);
    pipe(...operations: Array<(...args: unknown[]) => unknown>): Observable<T>;
  }
}

declare module 'rxjs/operators' {
  export function map<T, R>(project: (value: T) => R): (source: unknown) => unknown;
  export function tap<T>(effect: (value: T) => void): (source: unknown) => unknown;
}
