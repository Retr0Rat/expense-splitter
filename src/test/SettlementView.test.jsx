import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, test, expect, vi } from 'vitest'
import { createGroup, addExpense } from '../storage'
import SettlementView from '../views/SettlementView'

beforeEach(() => {
  localStorage.clear()
})

test('shows "All settled up!" when there are no expenses', () => {
  const group = createGroup('Trip', ['Alice', 'Bob'])

  render(<SettlementView groupId={group.id} onBack={() => {}} />)

  expect(screen.getByText('All settled up!')).toBeInTheDocument()
})

test('back button calls onBack', async () => {
  const user = userEvent.setup()
  const group = createGroup('Trip', ['Alice', 'Bob'])
  const onBack = vi.fn()

  render(<SettlementView groupId={group.id} onBack={onBack} />)
  await user.click(screen.getByRole('button', { name: 'Back' }))

  expect(onBack).toHaveBeenCalledOnce()
})

test('renders each settlement as "X pays Y $amount"', () => {
  const group = createGroup('Trip', ['Alice', 'Bob'])
  addExpense(group.id, { description: 'Dinner', amount: 100, paidBy: 'Alice' })

  render(<SettlementView groupId={group.id} onBack={() => {}} />)

  expect(screen.getByText(/Bob pays Alice \$50\.00/)).toBeInTheDocument()
})
