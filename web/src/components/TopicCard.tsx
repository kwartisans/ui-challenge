import type { Topic } from '../data/mockTopics'
import './TopicCard.css'

interface TopicCardProps {
  topic: Topic
}

export function TopicCard({ topic }: TopicCardProps) {
  return (
    <article className="topic-card">
      <div className="topic-card__top">
        {topic.isPopular && (
          <span className="topic-card__badge">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="var(--gold)"
              aria-hidden="true"
            >
              <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
            </svg>
            Popular
          </span>
        )}
      </div>
      <h2 className="topic-card__title">{topic.title}</h2>
      <p className="topic-card__summary">{topic.summary}</p>
      <p className="topic-card__law">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" />
          <path d="M4 19V5" />
        </svg>
        {topic.lawReference}
      </p>
    </article>
  )
}