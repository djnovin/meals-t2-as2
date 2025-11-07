import clsx from 'clsx';
import React from 'react'

type CheckboxOption = {
    label: string;
    description?: string;
    value: string;
}

interface StackedCheckboxProps {
    options: ReadonlyArray<CheckboxOption>;
    value?: string | null;
    onChange?: (value: string | null) => void;
}

export const StackedCheckbox = ({ options, value: controlledValue, onChange }: StackedCheckboxProps) => {
    const [selected, setSelected] = React.useState<string | null>(controlledValue ?? null);

    React.useEffect(() => {
        setSelected(controlledValue ?? null);
    }, [controlledValue]);

  return (
    <div className="gap-y-4 flex flex-col">
        {options.map((option) => {
            const isSelected = selected === option.value;

            const handleToggle = () => {
                const next = isSelected ? null : option.value;
                setSelected(next);
                if (onChange) {
                    onChange(next);
                }
            };

            return (
                <button
                    key={option.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={handleToggle}
                    className={clsx('w-full text-left flex flex-col p-4 border rounded-md', {
                        'bg-green-400': isSelected,
                        'bg-white': !isSelected,
                    })}
                >
                    <span className="font-medium">{option.label}</span>
                    {option.description && <span className="text-sm text-gray-600">{option.description}</span>}
                </button>
            );
        })}
    </div>
  )
}