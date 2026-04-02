import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, test, expect } from 'vitest'
import App from '../App'

beforeEach(() => {
  localStorage.clear()
})

test('renders without crashing', () => {
  render(<App />)
  expect(screen.getByText('Create a Group')).toBeInTheDocument()
})

test('after creating a group the dashboard view is shown', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByLabelText('Group name'), 'Road Trip')
  await user.type(screen.getByLabelText('Member 1'), 'Alice')
  await user.type(screen.getByLabelText('Member 2'), 'Bob')
  await user.click(screen.getByRole('button', { name: 'Create Group' }))

  expect(screen.getByText('Road Trip')).toBeInTheDocument()
  expect(screen.getByLabelText('Description')).toBeInTheDocument()
})

test('clicking Settle Up shows the settlement screen', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByLabelText('Group name'), 'Road Trip')
  await user.type(screen.getByLabelText('Member 1'), 'Alice')
  await user.type(screen.getByLabelText('Member 2'), 'Bob')
  await user.click(screen.getByRole('button', { name: 'Create Group' }))

  await user.type(screen.getByLabelText('Description'), 'Gas')
  await user.type(screen.getByLabelText('Amount'), '40')
  await user.selectOptions(screen.getByLabelText('Paid by'), 'Alice')
  await user.click(screen.getByRole('button', { name: 'Add' }))

  await user.click(screen.getByRole('button', { name: 'Settle Up' }))

  expect(screen.getByRole('heading', { name: 'Settle Up' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Back' })).toBeInTheDocument()
})

test('clicking Back from settlement returns to the dashboard', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.type(screen.getByLabelText('Group name'), 'Road Trip')
  await user.type(screen.getByLabelText('Member 1'), 'Alice')
  await user.type(screen.getByLabelText('Member 2'), 'Bob')
  await user.click(screen.getByRole('button', { name: 'Create Group' }))

  await user.type(screen.getByLabelText('Description'), 'Gas')
  await user.type(screen.getByLabelText('Amount'), '40')
  await user.selectOptions(screen.getByLabelText('Paid by'), 'Alice')
  await user.click(screen.getByRole('button', { name: 'Add' }))

  await user.click(screen.getByRole('button', { name: 'Settle Up' }))
  await user.click(screen.getByRole('button', { name: 'Back' }))

  expect(screen.getByText('Road Trip')).toBeInTheDocument()
  expect(screen.getByLabelText('Description')).toBeInTheDocument()
})
