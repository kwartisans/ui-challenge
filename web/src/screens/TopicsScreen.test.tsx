import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { TopicsScreen } from './TopicsScreen'

describe('TopicsScreen', () => {
  it('shows all topics and the count at first', () => {
    render(<TopicsScreen />)

    expect(screen.getByText('12 topics')).toBeInTheDocument()
    expect(screen.getByText('Dismissal without notice')).toBeInTheDocument()
  })

  it('filters by category when a chip is clicked', async () => {
    const user = userEvent.setup()
    render(<TopicsScreen />)

    await user.click(screen.getByRole('button', { name: 'Land' }))

    expect(screen.getByText('3 topics')).toBeInTheDocument()
    expect(
      screen.queryByText('Dismissal without notice'),
    ).not.toBeInTheDocument()
  })

  it('filters by search text once typing stops', async () => {
    const user = userEvent.setup()
    render(<TopicsScreen />)

    await user.type(screen.getByLabelText('Search topics'), 'dismissal')

    expect(await screen.findByText('1 topic')).toBeInTheDocument()
  })

  it('shows a message when nothing matches', async () => {
    const user = userEvent.setup()
    render(<TopicsScreen />)

    await user.type(screen.getByLabelText('Search topics'), 'zzz')

    expect(await screen.findByText('No topics found')).toBeInTheDocument()
  })
})