import type { Topic } from '../data/mockTopics'
import { BookIcon, StarIcon } from './icons'

interface TopicCardProps {
    topic: Topic
}

export function TopicCard({ topic }: TopicCardProps) {
    return (
        // Cards without the "Popular" label get a modifier class: Figma gives them more top space
        // so titles line up the same way in both kinds of card.
        <article className={`card${topic.isPopular ? '' : ' card--plain'}`}>
            {topic.isPopular && (
                <span className="card__popular">
                    <StarIcon /> Popular
                </span>
            )}
            <h2 className="card__title">{topic.title}</h2>
            <p className="card__summary">{topic.summary}</p>
            <p className="card__law">
                <BookIcon /> {topic.lawReference}
            </p>
        </article>
    )
}