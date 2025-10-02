import { useCallback, useEffect, useState } from 'react'


type LocalStorageSetValue = string;
type LocalStorageReturnValue = LocalStorageSetValue | null;

type UseLocalStorage = (key: string) => [
  value: LocalStorageReturnValue,
  {
    setItem: (value: LocalStorageSetValue) => void;
    removeItem: () => void;
  }
];
const  setInitialState = (key: string): LocalStorageSetValue | null => {
  const item = key ? localStorage.getItem(key) : null;
  const initialValue: LocalStorageReturnValue = item ? JSON.parse(item) : null;
     
  if(initialValue) return initialValue;
  else return null;
}
const useLocalStorage : UseLocalStorage = (key) => {
  const [value, setValue] = useState<LocalStorageReturnValue>(()=> setInitialState(key));
  useEffect(()=>{
    if(value !== null){
      localStorage.setItem(key, JSON.stringify(value));
    }
  },[value, key])

  const setItem = useCallback((item: LocalStorageSetValue) =>{
      setValue(item);
  }, [])

  const removeItem = useCallback(() => {
      setValue("");
  }, [])
  return [value, { setItem, removeItem }];
}

export default useLocalStorage
