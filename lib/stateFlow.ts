import { useState, useEffect } from 'react';

export class StateFlow<T> {
  private _value: T;
  private listeners: ((value: T) => void)[] = [];

  constructor(initialValue: T) {
    this._value = initialValue;
  }

  get value(): T {
    return this._value;
  }

  set value(newValue: T) {
    if (this._value === newValue) return;
    this._value = newValue;
    this.listeners.forEach(listener => listener(newValue));
  }

  subscribe(listener: (value: T) => void) {
    this.listeners.push(listener);
    listener(this._value);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }
}

export function useStateFlow<T>(stateFlow: StateFlow<T>): T {
  const [value, setValue] = useState(stateFlow.value);
  useEffect(() => {
    return stateFlow.subscribe(setValue);
  }, [stateFlow]);
  return value;
}
