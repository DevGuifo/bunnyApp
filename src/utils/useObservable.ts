import { useEffect, useState } from 'react';

export default function useObservable<T = any>(observable: any, initialValue: T | null = null): T | null {
  const [value, setValue] = useState<T | null>(initialValue);

  useEffect(() => {
    if (!observable || typeof observable.subscribe !== 'function') {
      return;
    }

    const subscription = observable.subscribe((v: T) => {
      setValue(v);
    });

    return () => {
      try {
        if (subscription && typeof subscription.unsubscribe === 'function') {
          subscription.unsubscribe();
        } else if (typeof subscription === 'function') {
          subscription();
        }
      } catch (e) {
        // ignore
      }
    };
  }, [observable]);

  return value;
}
