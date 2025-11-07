import { DailyCarbonGoal, AboutCard } from "@/components";
import { ArrowLeftIcon } from "@radix-ui/react-icons";
import { IconButton } from "@/components/IconButton";

const SettingsPage = () => {
  return (
    <div className="flex flex-col gap-y-4 w-full h-full">
        <IconButton url="/">
              <ArrowLeftIcon className="w-6 h-6" />
        </IconButton>
      <DailyCarbonGoal />
      <AboutCard />
    </div>
  );
};

export default SettingsPage;
