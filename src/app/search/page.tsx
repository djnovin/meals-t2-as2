"use client";

import React from "react";
import Link from "next/link";
import { Search } from "@/components";
import { ArrowLeftIcon } from "@radix-ui/react-icons";
import { IconButton } from "@/components/IconButton";
import useMealsStore, { type Meal, DEFAULT_MEALS } from "@/store/useMealsStore";

const SearchPage: React.FC = () => {
    const [query, setQuery] = React.useState("");

    // gather all meals across dates
    const mealsByDate = useMealsStore((s) => s.mealsByDate);
    const allMeals = React.useMemo(() => {
        const dynamicMeals = Object.values(mealsByDate).flat();
        if (!dynamicMeals.length) {
            return DEFAULT_MEALS;
        }
        const map = new Map<string, Meal>();
        DEFAULT_MEALS.forEach((meal) => {
            map.set(meal.id, meal);
        });
        dynamicMeals.forEach((meal) => {
            map.set(meal.id, meal);
        });
        return Array.from(map.values());
    }, [mealsByDate]);

    // filtered results when user types a query
    const results = React.useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return [] as Meal[];
        return allMeals.filter((m) => m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q));
    }, [allMeals, query]);

    // derive "popular" meals when there's no query: sort by carbonImpact desc and unique by name
    const popular = React.useMemo(() => {
        const map = new Map<string, Meal>();
        allMeals
            .slice()
            .sort((a, b) => b.carbonImpact - a.carbonImpact)
            .forEach((m) => {
                if (!map.has(m.name)) map.set(m.name, m);
            });
        return Array.from(map.values()).slice(0, 12);
    }, [allMeals]);

    return (
        <div className="flex flex-col gap-y-4 w-full h-full">
            <section className="flex flex-row items-center space-x-1">
                <IconButton url="/">
                    <ArrowLeftIcon className="w-6 h-6" />
                </IconButton>
                <Search onDebouncedChange={setQuery} />
            </section>

            <section>
                {query ? (
                    <div>
                        <h3 className="text-lg font-medium mb-2">Results for &quot;{query}&quot;</h3>
                        {results.length ? (
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {results.map((m) => (
                                    <li key={m.id}>
                                        <Link
                                            href={`/search/${m.id}`}
                                            className="bg-white p-3 rounded shadow-sm flex justify-between items-center hover:shadow transition"
                                        >
                                            <div>
                                                <div className="font-medium">{m.name}</div>
                                                <div className="text-sm text-gray-500">{m.category}</div>
                                            </div>
                                            <div className="text-sm text-gray-700">{m.carbonImpact} kg</div>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="text-sm text-gray-500">No matches found.</div>
                        )}
                    </div>
                ) : (
                    <div>
                        <h3 className="text-lg font-medium mb-2">Popular meals</h3>
                        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {popular.map((m) => (
                                <li key={m.id}>
                                    <Link
                                        href={`/search/${m.id}`}
                                        className="bg-white p-3 rounded shadow-sm block hover:shadow transition"
                                    >
                                        <div className="font-medium">{m.name}</div>
                                        <div className="text-sm text-gray-500">{m.category} • {m.carbonImpact} kg</div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </section>
        </div>
    );
};

export default SearchPage;
