"use client";

import { BarChartIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import React from "react";
import { useCarbonGoalStore } from "@/store";
import useMealsStore from "@/store/useMealsStore";

export const Summary: React.FC = () => {
	const dailyGoal = useCarbonGoalStore((s) => s.target ?? 10);
	const today = new Date().toISOString().slice(0, 10);
	const todaysMeals = useMealsStore((s) => s.mealsByDate[today] ?? []);

	const todaysImpact = React.useMemo(() => todaysMeals.reduce((sum, m) => sum + (m?.carbonImpact ?? 0), 0), [todaysMeals]);
	const percentage = dailyGoal > 0 ? (todaysImpact / dailyGoal) * 100 : 0;
	const isOverGoal = todaysImpact > dailyGoal;

	// constants for SVG circle
	const radius = 80;
	const circumference = 2 * Math.PI * radius; // ~502.65
	const dash = Math.min(
		Math.max((percentage / 100) * circumference, 0),
		circumference,
	);

	return (
		<div className="flex flex-col rounded-lg items-center bg-white p-4 gap-y-2">
			<p className="text-lg">Todays Impact</p>
			<div className="flex items-baseline justify-center gap-2">
				<span className="text-4xl text-black">{Math.round(todaysImpact)}</span>
				<span className="text-black opacity-60">kg CO₂e</span>
			</div>
			<div className="relative w-48 h-48 mx-auto mb-4">
				<svg
					className="w-full h-full transform -rotate-90"
					role="img"
					aria-labelledby="progressTitle"
				>
					<title id="progressTitle">
						Daily progress toward CO₂ reduction goal
					</title>
					{/* Background circle */}
					<circle
						cx="96"
						cy="96"
						r={radius}
						fill="none"
						stroke="#F8F9F6"
						strokeWidth="12"
					/>
					{/* Progress circle */}
					<circle
						cx="96"
						cy="96"
						r={radius}
						fill="none"
						stroke={isOverGoal ? "#EF9A9A" : "#B8E1A9"}

						strokeWidth="12"
						strokeDasharray={`${dash} ${circumference}`}
						strokeLinecap="round"
					/>
				</svg>
				<div className="absolute inset-0 flex flex-col items-center justify-center">
					<span className="text-3xl text-[#2E2E2E]">
						{Math.round(percentage)}%
					</span>
					<span className="text-sm text-[#2E2E2E] opacity-60">
						of {dailyGoal} kg goal
					</span>
				</div>
			</div>
			<Link
				href="/weekly-insights"
				className="text-sm text-black opacity-60 flex flex-row items-center"
			>
				<BarChartIcon className="w-4 h-4 inline-block mr-1" />
				View weekly insights
			</Link>
		</div>
	);
};
