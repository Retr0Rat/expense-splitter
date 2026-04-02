import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, test, expect, vi } from 'vitest'
import HomeView from '../views/HomeView'

beforeEach(() => {
  localStorage.clear()
})

test('renders group name field and two member fields', () => {
  render(<HomeView onGroupCreated={() => {}} />)

  expect(screen.getByLabelText('Group name')).toBeInTheDocument()
  expect(screen.getByLabelText('Member 1')).toBeInTheDocument()
  expect(screen.getByLabelText('Member 2')).toBeInTheDocument()
})

test('can add a member field', async () => {
  const user = userEvent.setup()
  render(<HomeView onGroupCreated={() => {}} />)

  await user.click(screen.getByText('+ Add member'))

  expect(screen.getByLabelText('Member 3')).toBeInTheDocument()
})

test('submitting a valid form calls onGroupCreated with a group id', async () => {
  const user = userEvent.setup()
  const onGroupCreated = vi.fn()
  render(<HomeView onGroupCreated={onGroupCreated} />)

  await user.type(screen.getByLabelText('Group name'), 'Trip to Vegas')
  await user.type(screen.getByLabelText('Member 1'), 'Alice')
  await user.type(screen.getByLabelText('Member 2'), 'Bob')
  await user.click(screen.getByRole('button', { name: 'Create Group' }))

  expect(onGroupCreated).toHaveBeenCalledOnce()
  expect(typeof onGroupCreated.mock.calls[0][0]).toBe('string')
})
