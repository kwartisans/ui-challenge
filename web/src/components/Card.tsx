import type { Topic } from "../data/mockTopics";
import { HugeiconsIcon } from "@hugeicons/react";
import { Book01Icon } from "@hugeicons/core-free-icons";

interface CardProps {
  topic: Topic;
}

const Card = ({ topic }: CardProps) => {
  return (
    <div className="w-full h-fit gap-2 rounded-2xl border border-black/10  bg-white p-6">
      <div className="flex items-end min-h-7 justify-end">
        {topic.isPopular && (
          <div className=" flex items-center gap-2 text-sm text-black/70 font-medium ">
            <span className="text-main text-xl">★</span>
            <span>Popular</span>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold ">{topic.title}</h3>

        <p className=" line-clamp-2 text-black/70 text-base ">{topic.summary}</p>

        <div className=" flex text-secondary items-center gap-2 text-sm ">
          <HugeiconsIcon icon={Book01Icon} size={20} />
          <span>{topic.lawReference}</span>
        </div>
      </div>
    </div>
  );
};

export default Card;
