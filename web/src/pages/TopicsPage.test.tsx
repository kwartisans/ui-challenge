import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchTopics } from '../api/topicsApi';
import { MOCK_TOPICS } from '../data/mockTopics';
import { TopicsPage } from './TopicsPage';

// Replace the network layer so tests are fast and fully under our control.
vi.mock('../api/topicsApi', () => ({ fetchTopics: vi.fn() }));
const mockFetchTopics = vi.mocked(fetchTopics);

describe('TopicsPage', () => {
  beforeEach(() => {
    mockFetchTopics.mockReset();
  });

  it('shows every topic and the topic count once loaded', async () => {
    mockFetchTopics.mockResolvedValue(MOCK_TOPICS);
    render(<TopicsPage />);

    expect(screen.getByText('Loading topics…')).toBeInTheDocument();
    expect(await screen.findByText('12 topics')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(12);
  });

  it('filters by category chip and by search text', async () => {
    const user = userEvent.setup();
    mockFetchTopics.mockResolvedValue(MOCK_TOPICS);
    render(<TopicsPage />);
    await screen.findByText('12 topics');

    await user.click(screen.getByRole('button', { name: 'Labour' }));
    expect(screen.getByRole('button', { name: 'Labour' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('3 topics')).toBeInTheDocument();

    // Search is debounced, so wait for the result instead of expecting it instantly.
    await user.type(screen.getByRole('searchbox', { name: 'Search topics' }), 'overtime');
    expect(await screen.findByText('1 topic')).toBeInTheDocument();

    const [card] = screen.getAllByRole('article');
    expect(within(card).getByRole('heading', { name: 'Overtime pay rules' })).toBeInTheDocument();
  });

  it('shows an empty state that can clear the filters', async () => {
    const user = userEvent.setup();
    mockFetchTopics.mockResolvedValue(MOCK_TOPICS);
    render(<TopicsPage />);
    await screen.findByText('12 topics');

    await user.type(screen.getByRole('searchbox'), 'no such topic');
    expect(await screen.findByText('No topics found')).toBeInTheDocument();

    // Clearing skips the debounce, so the full list is back immediately.
    await user.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.getByText('12 topics')).toBeInTheDocument();
  });

  it('shows an error and loads again when "Try again" is clicked', async () => {
    const user = userEvent.setup();
    mockFetchTopics
      .mockRejectedValueOnce(new Error('Network down'))
      .mockResolvedValueOnce(MOCK_TOPICS);
    render(<TopicsPage />);

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent("Couldn't load topics");
    expect(alert).toHaveTextContent('Network down');

    await user.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByText('12 topics')).toBeInTheDocument();
    expect(mockFetchTopics).toHaveBeenCalledTimes(2);
  });
});
