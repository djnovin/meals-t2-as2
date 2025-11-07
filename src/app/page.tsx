"use client";

import { Breakdown } from "@/components";
import { IconButton } from "@/components/IconButton";
import { Summary } from "@/components/Summary";
import { GearIcon, PlusIcon } from "@radix-ui/react-icons";
import useMealsStore, { type Meal } from "@/store/useMealsStore";
import type { ComponentProps } from "react";
import Link from "next/link";

interface ButtonProps {
	icon?: React.ReactNode;
	iconPosition?: "left" | "right";
	text?: string;
}

export const Button = ({
	icon,
	iconPosition,
	text,
	...props
}: ButtonProps & ComponentProps<"button">) => {
	return (
		<button
			type="button"
			onClick={props?.onClick}
			className="w-full flex flex-row space-x-2 rounded-full bg-black py-3 px-6 text-white items-center justify-center hover:bg-gray-800 transition shadow-lg"
			{...props}
		>
			{icon && iconPosition === "left" && icon}
			{icon && iconPosition === "right" && icon}
			<span className="">{text}</span>
		</button>
	);
};

export const AddMealButton: React.FC = () => {
	const addMeal = useMealsStore((s) => s.addMeal);

	const handleAdd = () => {
		const id = String(Date.now());
		const sample: Meal = {
			id,
			name: `Sample Meal ${id.slice(-4)}`,
			category: ["Breakfast", "Lunch", "Dinner", "Snack"][
				Math.floor(Math.random() * 4)
			],
			carbonImpact: Number((Math.random() * 4).toFixed(2)),
		};
		const today = new Date().toISOString().slice(0, 10);
		addMeal(today, sample);
	};

	return (
		<div className="fixed bottom-6 left-0 right-0 mx-auto px-4">
			<button
				type="button"
				onClick={handleAdd}
				className="w-full flex flex-row space-x-2 rounded-full bg-black py-3 px-6 text-white items-center justify-center hover:bg-gray-800 transition shadow-lg"
			>
				<PlusIcon className="w-4 h-4" />
				<span className="">Add Meal</span>
			</button>
		</div>
	);
};

export default function Home() {
	const today = new Date().toISOString().slice(0, 10);
	const meals = useMealsStore((s) => s.mealsByDate[today] ?? []);
	const removeMeal = useMealsStore((s) => s.removeMeal);

	return (
		<div className="flex flex-col gap-y-4 w-full h-full">
			<section className="flex flex-row justify-end">
				<IconButton url="/settings">
					<GearIcon className="w-6 h-6" />
				</IconButton>
			</section>
			<section>
				<Summary />
				<Breakdown
					data={meals.map((meal) => ({
						id: meal.id,
						name: meal.name,
						category: meal.category,
						value: meal.carbonImpact,
						date: today,
					}))}
					onRemove={({ id, date }) => removeMeal(date, id)}
				/>
			</section>
      <div className="fixed bottom-6 left-0 right-0 mx-auto px-4">
        <Link href="/search">
          <Button text="Add Meal" icon={<PlusIcon className="w-4 h-4" />} iconPosition="left" />
        </Link>
      </div>
		</div>
	);
}
