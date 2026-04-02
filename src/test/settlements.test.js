import { beforeEach, test, expect } from 'vitest'
import { createGroup, addExpense, getGroup } from '../storage'
import { calculateSettlements } from '../settlements'

beforeEach(() => {
  localStorage.clear()
})

test('calculateSettlements returns empty array when there are no expenses', () => {
  const group = createGroup('Trip', ['Alice', 'Bob'])
  expect(calculateSettlements(group)).toEqual([])
})

test('calculateSettlements: one expense paid by one person means the other owes half', () => {
  const group = createGroup('Trip', ['Alice', 'Bob'])
  addExpense(group.id, { description: 'Dinner', amount: 100, paidBy: 'Alice' })
  const fresh = getGroup(group.id)

  expect(calculateSettlements(fresh)).toEqual([{ from: 'Bob', to: 'Alice', amount: 50 }])
})

test('calculateSettlements: multiple expenses with multiple payers produce correct transfers', () => {
  const group = createGroup('Trip', ['Alice', 'Bob', 'Carol'])
  addExpense(group.id, { description: 'Hotel', amount: 90, paidBy: 'Alice' })
  addExpense(group.id, { description: 'Fuel', amount: 30, paidBy: 'Bob' })
  const fresh = getGroup(group.id)

  const settlements = calculateSettlements(fresh)

  const totalTransferred = settlements.reduce((sum, s) => sum + s.amount, 0)
  expect(totalTransferred).toBeCloseTo(50)
  expect(settlements.every((s) => s.from !== s.to)).toBe(true)
  const toAlice = settlements.filter((s) => s.to === 'Alice')
  const totalToAlice = toAlice.reduce((sum, s) => sum + s.amount, 0)
  expect(totalToAlice).toBeCloseTo(50)
})
