import { Book, Star } from "lucide-react";
import type { Topic } from "../data/mockTopics";

interface TopicCardProps {
  topic: Topic;
}

export default function TopicCard({ topic }: TopicCardProps) {
  return (
    <article className="h-full rounded-xl border border-line bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-page px-2.5 py-0.5 text-xs font-medium text-muted">
          {topic.category}
        </span>
        {topic.isPopular && (
          <span className="flex items-center gap-1 text-xs font-semibold text-muted">
            <Star
              className="size-3.5 fill-brand text-brand"
              aria-hidden="true"
            />
            Popular
          </span>
        )}
      </div>

      <h2 className="mt-2 text-lg font-semibold text-ink">{topic.title}</h2>
      <p className="mt-1 line-clamp-1 text-[15px] text-muted">
        {topic.summary}
      </p>

      <p className="mt-2 flex items-center gap-1.5 text-[13px] font-medium text-law">
        <Book className="size-3.5 shrink-0" aria-hidden="true" />
        {topic.lawReference}
      </p>
    </article>
  );
}
