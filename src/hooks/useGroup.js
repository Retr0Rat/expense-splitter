import { useState } from 'react'
import {
  getGroup,
  addExpense as storageAddExpense,
  deleteExpense as storageDeleteExpense,
} from '../storage'

export function useGroup(groupId) {
  const [group, setGroup] = useState(() => getGroup(groupId))

  function addExpense(fields) {
    const expense = storageAddExpense(groupId, fields)
    setGroup((prev) => ({ ...prev, expenses: [...prev.expenses, expense] }))
  }

  function deleteExpense(expenseId) {
    storageDeleteExpense(groupId, expenseId)
    setGroup((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== expenseId),
    }))
  }

  return { group, addExpense, deleteExpense }
}
