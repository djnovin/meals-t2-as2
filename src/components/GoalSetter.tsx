"use client";

import { useState } from "react";
import { useCarbonGoalStore } from "@/store";

interface GoalSetterProps {
  target?: number;
  min?: number;
  max?: number;
}

export const GoalSetter = ({
  target: initialTarget,
  min = 2,
  max = 15,
}: GoalSetterProps) => {
  const DEFAULT_GOAL = 6;

  const storeTarget = useCarbonGoalStore((s) => s.target ?? DEFAULT_GOAL);
  const setTargetInStore = useCarbonGoalStore((s) => s.setTarget);

  const [target, setTarget] = useState<number>(initialTarget ?? storeTarget ?? DEFAULT_GOAL);

  const handleSave = () => {
    setTargetInStore(target);
  };

  return (
    <div className="bg-gray-200 rounded-lg py-6 px-4 mt-4 flex flex-col gap-y-4">
      <div className="flex items-center justify-between">
        <div className="text-lg font-medium gap-x-2">
          {target}
          <span className="text-sm text-gray-500 ml-2">kg CO₂e</span>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="ml-4 inline-flex items-center px-3 py-1 rounded bg-black text-white text-sm hover:bg-gray-800"
        >
          Save
        </button>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        value={target}
        onChange={(e) => setTarget(Number(e.target.value))}
      />
    </div>
  );
};
