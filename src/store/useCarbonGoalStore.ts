import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CarbonGoalState {
    target: number | null;
    setTarget: (value: number) => void; 
}

export const useCarbonGoalStore = create<CarbonGoalState>()(
    persist(
        (set) => ({
            target: 6,
            setTarget: (value: number) => set({ target: value }),
        }),
        {
            name: 'carbon-goal-storage',
        }
    )
);