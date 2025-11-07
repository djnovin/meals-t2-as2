import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Meal = {
  id: string;
  name: string;
  category: string;
  carbonImpact: number; // kg CO₂e
};

interface MealsState {
  // keyed by ISO date (YYYY-MM-DD)
  mealsByDate: Record<string, Meal[]>;
  setMealsForDate: (date: string, meals: Meal[]) => void;
  addMeal: (date: string, meal: Meal) => void;
  removeMeal: (date: string, id: string) => void;
  clearMeals: () => void;
  // selector helper
  getTotalForDate: (date: string) => number;
}

// persisted meals store (per-device storage)
const todayKey = () => new Date().toISOString().slice(0, 10);

export const DEFAULT_MEALS: Meal[] = [
  { id: 'm1', name: 'Veggie Bowl', category: 'Dinner', carbonImpact: 0.6 },
  { id: 'm2', name: 'Beef Steak', category: 'Dinner', carbonImpact: 4.2 },
  { id: 'm3', name: 'Chicken Salad', category: 'Lunch', carbonImpact: 1.1 },
];

export const useMealsStore = create<MealsState>()(
  persist(
    (set, get) => ({
      mealsByDate: {
        // sample initial data for prototyping
        [todayKey()]: DEFAULT_MEALS.map((meal) => ({ ...meal })),
      },
      setMealsForDate: (date: string, meals: Meal[]) => set((state) => ({ mealsByDate: { ...state.mealsByDate, [date]: meals } })),
      addMeal: (date: string, meal: Meal) =>
        set((state) => ({ mealsByDate: { ...state.mealsByDate, [date]: [meal, ...(state.mealsByDate[date] ?? [])] } })),
      removeMeal: (date: string, id: string) =>
        set((state) => ({ mealsByDate: { ...state.mealsByDate, [date]: (state.mealsByDate[date] ?? []).filter((m) => m.id !== id) } })),
      clearMeals: () => set({ mealsByDate: {} }),
      getTotalForDate: (date: string) => {
        const meals = get().mealsByDate[date] ?? [];
        return meals.reduce((sum, m) => sum + (m?.carbonImpact ?? 0), 0);
      },
    }),
    { name: 'meals-storage' },
  ),
);

export default useMealsStore;
