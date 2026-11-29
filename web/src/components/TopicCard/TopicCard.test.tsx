import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Topic } from '../../data/mockTopics';
import { TopicCard } from './TopicCard';

const baseTopic: Topic = {
  id: 1,
  category: 'Labour',
  title: 'Dismissal without notice',
  summary: 'An employer must give notice before ending a work contract.',
  lawReference: 'Law No. 66/2018 regulating labour',
  isPopular: true,
  questionCount: 18,
  updatedAt: '2026-10-14',
};

describe('TopicCard', () => {
  it('shows every field from the design', () => {
    render(<TopicCard topic={baseTopic} />);

    expect(screen.getByRole('heading', { name: 'Dismissal without notice' })).toBeInTheDocument();
    expect(screen.getByText('Labour')).toBeInTheDocument();
    expect(screen.getByText('Popular')).toBeInTheDocument();
    expect(screen.getByText('Law No. 66/2018 regulating labour')).toBeInTheDocument();
    expect(screen.getByText('18 questions')).toBeInTheDocument();
    expect(screen.getByText('Oct 14, 2026')).toBeInTheDocument();
  });

  it('hides the optional parts when the data does not have them', () => {
    const plainTopic: Topic = {
      ...baseTopic,
      isPopular: false,
      questionCount: undefined,
      updatedAt: undefined,
    };
    render(<TopicCard topic={plainTopic} />);

    expect(screen.queryByText('Popular')).not.toBeInTheDocument();
    expect(screen.queryByText(/questions?$/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Updated/)).not.toBeInTheDocument();
  });
});
