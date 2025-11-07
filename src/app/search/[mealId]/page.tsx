"use client";

import React from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeftIcon } from "@radix-ui/react-icons";
import { IconButton } from "@/components/IconButton";
import { StackedCheckbox } from "@/components";
import useMealsStore, { type Meal, DEFAULT_MEALS } from "@/store/useMealsStore";

const SERVING_OPTIONS = [
  { value: "1", label: "Small", description: "1 serving" },
  { value: "2", label: "Medium", description: "2 servings" },
  { value: "3", label: "Large", description: "3 servings" },
] as const;

const formatNumber = (value: number) => Number.parseFloat(value.toFixed(2));

const MealDetailPage: React.FC = () => {
  const router = useRouter();
  const params = useParams<{ mealId: string }>();
  const mealId = params?.mealId ?? "";

  const mealsByDate = useMealsStore((s) => s.mealsByDate);
  const addMeal = useMealsStore((s) => s.addMeal);

  const allMeals = React.useMemo(() => Object.values(mealsByDate).flat(), [mealsByDate]);
  const baseMealFromStore = React.useMemo<Meal | undefined>(
    () => allMeals.find((meal) => meal.id === mealId),
    [allMeals, mealId],
  );
  const fallbackMeal = React.useMemo<Meal | undefined>(
    () => DEFAULT_MEALS.find((meal) => meal.id === mealId),
    [mealId],
  );
  const baseMeal = baseMealFromStore ?? fallbackMeal;

  const [selectedServing, setSelectedServing] = React.useState<string | null>("1");
  const servings = selectedServing ? Number(selectedServing) : 0;
  const carbonPerServing = baseMeal?.carbonImpact ?? 0;
  const totalImpact = servings ? formatNumber(carbonPerServing * servings) : 0;

  const handleAddToToday = () => {
    if (!baseMeal || !servings) return;
    const today = new Date().toISOString().slice(0, 10);
    addMeal(today, {
      id: `${baseMeal.id}-${Date.now()}`,
      name: baseMeal.name,
      category: baseMeal.category,
      carbonImpact: totalImpact,
    });
    router.push("/");
  };

  if (!baseMeal) {
    return (
      <div className="flex flex-col gap-y-4 w-full h-full">
        <section>
          <IconButton url="/search">
            <ArrowLeftIcon className="w-6 h-6" />
          </IconButton>
        </section>
        <section className="bg-white rounded-lg p-6">
          <h1 className="text-2xl font-semibold mb-2">Meal not found</h1>
          <p className="text-gray-600">We couldn&apos;t find details for this meal. Try searching again.</p>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-y-6 w-full h-full">
      <section className="flex items-center space-x-2">
        <IconButton url="/search">
          <ArrowLeftIcon className="w-6 h-6" />
        </IconButton>
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{baseMeal.name}</h1>
          <p className="text-sm text-gray-500">{baseMeal.category}</p>
        </div>
      </section>

      <section className="bg-white rounded-lg p-6 flex flex-col gap-y-4">
        <div>
          <h2 className="text-lg font-medium text-gray-900">Select serving size</h2>
          <p className="text-sm text-gray-500">Base impact: {carbonPerServing} kg CO₂e per serving</p>
        </div>
        <StackedCheckbox
          options={SERVING_OPTIONS}
          value={selectedServing}
          onChange={setSelectedServing}
        />
        <div className="flex items-center justify-between bg-gray-100 rounded-md px-4 py-3">
          <span className="text-sm text-gray-600">Estimated impact</span>
          <span className="text-lg font-semibold text-gray-900">{totalImpact} kg CO₂e</span>
        </div>
        <button
          type="button"
          onClick={handleAddToToday}
          disabled={!servings}
          className="mt-2 inline-flex justify-center items-center rounded-full bg-black text-white py-3 px-6 text-sm font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Add to today&apos;s meals
        </button>
      </section>
    </div>
  );
};

export default MealDetailPage;
