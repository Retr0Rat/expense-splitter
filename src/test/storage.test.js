import { beforeEach, test, expect } from 'vitest'
import { createGroup, getGroup, addExpense, deleteExpense } from '../storage'

beforeEach(() => {
  localStorage.clear()
})

test('addExpense stores the first expense on a group', () => {
  const group = createGroup('Camping', ['Alice', 'Bob'])
  addExpense(group.id, { description: 'Tent', amount: 50, paidBy: 'Alice' })

  const retrieved = getGroup(group.id)
  expect(retrieved.expenses).toHaveLength(1)
  expect(retrieved.expenses[0]).toMatchObject({
    description: 'Tent',
    amount: 50,
    paidBy: 'Alice',
  })
  expect(typeof retrieved.expenses[0].id).toBe('string')
  expect(typeof retrieved.expenses[0].date).toBe('string')
})

test('addExpense appends without overwriting existing expenses', () => {
  const group = createGroup('Camping', ['Alice', 'Bob'])
  addExpense(group.id, { description: 'Tent', amount: 50, paidBy: 'Alice' })
  addExpense(group.id, { description: 'Food', amount: 30, paidBy: 'Bob' })

  const retrieved = getGroup(group.id)
  expect(retrieved.expenses).toHaveLength(2)
  expect(retrieved.expenses[0].description).toBe('Tent')
  expect(retrieved.expenses[1].description).toBe('Food')
})

test('createGroup stores data under a namespaced localStorage key', () => {
  const group = createGroup('Camping', ['Alice', 'Bob'])
  expect(localStorage.getItem(`expense-splitter:group:${group.id}`)).not.toBeNull()
})

test('deleteExpense removes the expense from storage', () => {
  const group = createGroup('Camping', ['Alice', 'Bob'])
  const expense = addExpense(group.id, { description: 'Tent', amount: 50, paidBy: 'Alice' })
  addExpense(group.id, { description: 'Food', amount: 30, paidBy: 'Bob' })

  deleteExpense(group.id, expense.id)

  const retrieved = getGroup(group.id)
  expect(retrieved.expenses).toHaveLength(1)
  expect(retrieved.expenses[0].description).toBe('Food')
})

test('getGroup returns null for an unknown id', () => {
  expect(getGroup('does-not-exist')).toBeNull()
})


test('createGroup persists a group that getGroup can retrieve', () => {
  const group = createGroup('Trip to Vegas', ['Alice', 'Bob', 'Carol'])

  const retrieved = getGroup(group.id)

  expect(retrieved).toEqual({
    id: group.id,
    name: 'Trip to Vegas',
    members: ['Alice', 'Bob', 'Carol'],
    expenses: [],
  })
})
