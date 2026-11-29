import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from './App'

// Loading takes ~600ms (fake delay) and search is debounced 300ms,
// so we wait with findBy and a longer timeout.
const WAIT = { timeout: 3000 }

describe('Legal Topics screen', () => {
  afterEach(cleanup) // unmount the component between tests so they do not affect each other

  it('shows all 12 topics after loading', async () => {
    render(<App />)
    expect(await screen.findByText('12 topics', {}, WAIT)).toBeTruthy()
  })

  it('filters by category chip', async () => {
    render(<App />)
    await screen.findByText('12 topics', {}, WAIT)
    fireEvent.click(screen.getByRole('button', { name: 'Land' }))
    expect(screen.getByText('3 topics')).toBeTruthy()
  })

  it('filters by search text and shows the empty state', async () => {
    render(<App />)
    await screen.findByText('12 topics', {}, WAIT)
    fireEvent.change(screen.getByLabelText('Search topics'), { target: { value: 'zzzz' } })
    expect(await screen.findByText('No topics found', {}, WAIT)).toBeTruthy()
  })
})
