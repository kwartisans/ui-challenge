import bookIcon from '../assets/icons/book.svg';
import starIcon from '../assets/icons/star.svg';
import type { Category } from '../data/mockTopics';
import type { TopicItem } from '../services/topicsService';

interface TopicCardProps {
  topic: TopicItem;
}

const CATEGORY_CLASS_MAP: Record<Category, string> = {
  Labour: 'topic-card__category--labour',
  Land: 'topic-card__category--land',
  Family: 'topic-card__category--family',
  Business: 'topic-card__category--business',
};

export function TopicCard({ topic }: TopicCardProps) {
  const hasMeta =
    topic.questionsCount !== undefined || topic.updatedAt !== undefined;

  return (
    <article className="topic-card">
      <div className="topic-card__top">
        <span
          className={`topic-card__category ${CATEGORY_CLASS_MAP[topic.category]}`}
        >
          {topic.category}
        </span>

        {topic.isPopular && (
          <span className="topic-card__popular">
            <img src={starIcon} alt="" width={14} height={14} aria-hidden="true" />
            <span>Popular</span>
          </span>
        )}
      </div>

      <h2 className="topic-card__title">{topic.title}</h2>

      <p className="topic-card__summary">{topic.summary}</p>

      <div className="topic-card__footer">
        <div className="topic-card__law">
          <span className="topic-card__law-icon" aria-hidden="true">
            <img src={bookIcon} alt="" width={11} height={12} />
          </span>
          <span className="topic-card__law-text">{topic.lawReference}</span>
        </div>

        {hasMeta && (
          <div className="topic-card__meta">
            {topic.questionsCount !== undefined && (
              <span>
                {topic.questionsCount}{' '}
                {topic.questionsCount === 1 ? 'question' : 'questions'}
              </span>
            )}
            {topic.updatedAt !== undefined && <span>{topic.updatedAt}</span>}
          </div>
        )}
      </div>
    </article>
  );
}
