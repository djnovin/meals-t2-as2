"use client";

import { type ChangeEvent, useEffect, useState } from "react";
import { MagnifyingGlassIcon } from "@radix-ui/react-icons";

const DEFAULT_DEBOUNCE_DELAY = 300;

interface SearchProps {
	placeholder?: string;
	delay?: number;
	onDebouncedChange?: (value: string) => void;
}

export const Search = (props: SearchProps) => {
	const {
		placeholder = "Search your meal or ingredient...",
		delay = DEFAULT_DEBOUNCE_DELAY,
		onDebouncedChange,
	} = props;
	const [search, setSearch] = useState("");
	const [debounced, setDebounced] = useState(search);

	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		setSearch(e.target.value);
	};

	useEffect(() => {
		const timeout = setTimeout(() => setDebounced(search), delay);
		return () => clearTimeout(timeout);
	}, [search, delay]);

	useEffect(() => {
		onDebouncedChange?.(debounced);
	}, [debounced, onDebouncedChange]);

	return (
		<div className="flex items-center space-x-2 rounded-full py-1 w-full bg-white h-13 px-4">
			<MagnifyingGlassIcon className="w-6 h-6 text-gray-500" />
			<input
				type="text"
				value={search}
				onChange={handleChange}
				placeholder={placeholder}
				className="outline-none flex-1"
			/>
		</div>
	);
};
