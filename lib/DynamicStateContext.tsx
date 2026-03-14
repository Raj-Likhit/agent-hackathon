"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Overrides {
  [key: string]: any;
}

interface DynamicStateContextType {
  overrides: Overrides;
  applyOverride: (key: string, value: any) => void;
  resetOverrides: () => void;
}

const DynamicStateContext = createContext<DynamicStateContextType | undefined>(undefined);

export const DynamicStateProvider = ({ children }: { children: ReactNode }) => {
  const [overrides, setOverrides] = useState<Overrides>({});

  const applyOverride = (key: string, value: any) => {
    setOverrides(prev => ({ ...prev, [key]: value }));
  };

  const resetOverrides = () => {
    setOverrides({});
  };

  return (
    <DynamicStateContext.Provider value={{ overrides, applyOverride, resetOverrides }}>
      {children}
    </DynamicStateContext.Provider>
  );
};

export const useDynamicState = () => {
  const context = useContext(DynamicStateContext);
  if (context === undefined) {
    throw new Error('useDynamicState must be used within a DynamicStateProvider');
  }
  return context;
};
