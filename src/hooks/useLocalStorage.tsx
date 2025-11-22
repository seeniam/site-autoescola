import { useState, useEffect } from 'react';

export function useLocalStorage(key:any, initialValue:any) {
  const [value, setValue] = useState(() => {
    if (typeof window !== 'undefined') {

      const jsonValue = localStorage.getItem(key);
      if (jsonValue !== null) return JSON.parse(jsonValue);
  
      if (typeof initialValue === 'function') {
        return initialValue();
      } else {
        return initialValue;
      }
    }else{
      return initialValue
    }
    
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}