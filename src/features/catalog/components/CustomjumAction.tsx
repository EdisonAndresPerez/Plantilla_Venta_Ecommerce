import { Button } from "@/shared/components/ui/button";
import { Zap } from "lucide-react";
import { CustomjumStats } from "./CustomjumStats";

interface PropsClick {
  //definimos las funciones de los botones
  onClickExpolore: () => void;
  onClickTrends?: () => void;

  //definimos el contenido de los botones
  titleButtonExplore: string;
  titleButtonTrends?: string;
  stats?: {
    value: string;
    label: string;
  }[];
}

export const CustomjumAction = ({
  onClickExpolore,
  titleButtonExplore,
  stats,
}: PropsClick) => {
  return (
    <>
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-center mt-8 ">
        <Button
          onClick={onClickExpolore}
          size="lg"
          className="bg-yellow-500 hover:bg-yellow-600 text-black rounded-full px-10 h-14 text-lg font-semibold gap-2 cursor-pointer shadow-lg"
        >
          <Zap className="h-5 w-5" />
          {titleButtonExplore}
        </Button>

        {stats?.length ? <CustomjumStats stats={stats} /> : null}
      </div>
    </>
  );
};
