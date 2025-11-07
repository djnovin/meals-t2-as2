import { GoalSetter } from "./GoalSetter";
import { RecommnedGoals } from "./RecommnedGoals";

export const DailyCarbonGoal = () => {
  return (
    <div className="bg-white px-4 py-6 rounded-lg">
      <h2 className="text-2xl font-medium mb-4">Daily Carbon Goal</h2>
      <p className="test-gray-600 text-lg">
        Set your target daily carbon footprint. The average person produces
        about 10-15 kg CO₂e per day from food.
      </p>
      <RecommnedGoals />
      <GoalSetter />
    </div>
  );
};

