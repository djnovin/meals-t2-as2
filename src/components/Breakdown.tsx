import { TrashIcon } from "@radix-ui/react-icons";

interface BreakdownProps {
  data: {
    id: string;
    name: string;
    category: string;
    value: number;
    date: string;
  }[];
  onRemove?: (meal: { id: string; date: string }) => void;
}

export const Breakdown: React.FC<BreakdownProps> = ({ data, onRemove }) => {
  return (
    <div className="flex flex-col">
      <h3 className="text-2xl my-2 mt-4">Today</h3>
      {data.length !== 0 ? (
        <div className="flex flex-col gap-y-1 mt-2 w-full">
            {data.map((item) => (
            <div key={item.id} className="flex justify-between items-center bg-white p-2 rounded-lg w-full">
              <div className="flex flex-col">
                <span className="font-medium text-gray-900">{item.name}</span>
                <span className="text-sm text-gray-500">{item.category}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-gray-600">{item.value} kg CO₂e</span>
                {onRemove && (
                  <button
                    type="button"
                    onClick={() => onRemove({ id: item.id, date: item.date })}
                    className="text-gray-400 hover:text-red-500 transition"
                    aria-label={`Remove ${item.name}`}
                  >
                    <TrashIcon className="h-5 w-5" aria-hidden />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-y-1 w-full justify-center items-center py-12">
            <p>No meals logged today.</p>
        </div>
      )}
    </div>
  )
}