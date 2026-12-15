'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { PlanId } from '@/domain/membership';

interface PlanSelection {
  planId: PlanId;
  selectPlan: (planId: PlanId) => void;
}

const PlanSelectionContext = createContext<PlanSelection | null>(null);

/** Shares the chosen plan between the membership cards and the application form. */
export function PlanSelectionProvider({ children }: { children: ReactNode }) {
  const [planId, selectPlan] = useState<PlanId>('privilege');
  const value = useMemo(() => ({ planId, selectPlan }), [planId]);
  return <PlanSelectionContext.Provider value={value}>{children}</PlanSelectionContext.Provider>;
}

export function usePlanSelection(): PlanSelection {
  const selection = useContext(PlanSelectionContext);
  if (!selection) throw new Error('usePlanSelection must be used inside PlanSelectionProvider');
  return selection;
}
