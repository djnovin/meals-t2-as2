import type { PropsWithChildren } from "react";
import clsx from "clsx";

interface StackProps {
	direction: "vertical" | "horizontal";
}

export const Stack = (props: StackProps & PropsWithChildren) => {
	const { direction, children } = props;
	return (
		<div
			className={clsx({
				"flex flex-col gap-4": direction === "vertical",
				"flex flex-row gap-4": direction === "horizontal",
			})}
		>
			{children}
		</div>
	);
};
