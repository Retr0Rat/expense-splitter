import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, test, expect, vi } from 'vitest'
import { createGroup } from '../storage'
import DashboardView from '../views/DashboardView'

beforeEach(() => {
  localStorage.clear()
})

test('renders the group name', () => {
  const group = createGroup('Beach Trip', ['Alice', 'Bob'])
  render(<DashboardView groupId={group.id} onSettleUp={() => {}} />)

  expect(screen.getByText('Beach Trip')).toBeInTheDocument()
})

test('renders existing expenses with description, amount, payer, and date', () => {
  const group = createGroup('Beach Trip', ['Alice', 'Bob'])
  const { addExpense } = require('../storage')
  addExpense(group.id, { description: 'Sunscreen', amount: 12.5, paidBy: 'Alice' })

  render(<DashboardView groupId={group.id} onSettleUp={() => {}} />)

  expect(screen.getByText('Sunscreen')).toBeInTheDocument()
  expect(screen.getByText('$12.50')).toBeInTheDocument()
  expect(screen.getByText(/Paid by Alice/)).toBeInTheDocument()
})

test('add-expense form has description, amount, and payer dropdown with members', () => {
  const group = createGroup('Beach Trip', ['Alice', 'Bob'])
  render(<DashboardView groupId={group.id} onSettleUp={() => {}} />)

  expect(screen.getByLabelText('Description')).toBeInTheDocument()
  expect(screen.getByLabelText('Amount')).toBeInTheDocument()
  expect(screen.getByLabelText('Paid by')).toBeInTheDocument()
  expect(screen.getByRole('option', { name: 'Alice' })).toBeInTheDocument()
  expect(screen.getByRole('option', { name: 'Bob' })).toBeInTheDocument()
})

test('each expense row has a delete button', () => {
  const group = createGroup('Beach Trip', ['Alice', 'Bob'])
  const { addExpense } = require('../storage')
  addExpense(group.id, { description: 'Sunscreen', amount: 12.5, paidBy: 'Alice' })
  addExpense(group.id, { description: 'Ice cream', amount: 8, paidBy: 'Bob' })

  render(<DashboardView groupId={group.id} onSettleUp={() => {}} />)

  const deleteButtons = screen.getAllByRole('button', { name: /delete/i })
  expect(deleteButtons).toHaveLength(2)
})

test('clicking delete removes that expense from the list', async () => {
  const user = userEvent.setup()
  const group = createGroup('Beach Trip', ['Alice', 'Bob'])
  const { addExpense } = require('../storage')
  addExpense(group.id, { description: 'Sunscreen', amount: 12.5, paidBy: 'Alice' })
  addExpense(group.id, { description: 'Ice cream', amount: 8, paidBy: 'Bob' })

  render(<DashboardView groupId={group.id} onSettleUp={() => {}} />)

  const [firstDelete] = screen.getAllByRole('button', { name: /delete/i })
  await user.click(firstDelete)

  expect(screen.queryByText('Sunscreen')).not.toBeInTheDocument()
  expect(screen.getByText('Ice cream')).toBeInTheDocument()
})

test('submitting the form shows the new expense in the list', async () => {
  const user = userEvent.setup()
  const group = createGroup('Beach Trip', ['Alice', 'Bob'])
  render(<DashboardView groupId={group.id} onSettleUp={() => {}} />)

  await user.type(screen.getByLabelText('Description'), 'Ice cream')
  await user.type(screen.getByLabelText('Amount'), '8')
  await user.selectOptions(screen.getByLabelText('Paid by'), 'Bob')
  await user.click(screen.getByRole('button', { name: 'Add' }))

  expect(screen.getByText('Ice cream')).toBeInTheDocument()
  expect(screen.getByText('$8.00')).toBeInTheDocument()
  expect(screen.getByText(/Paid by Bob/)).toBeInTheDocument()
})
