import { useState } from 'react'
import { useGroup } from '../hooks/useGroup'

export default function DashboardView({ groupId, onSettleUp }) {
  const { group, addExpense, deleteExpense } = useGroup(groupId)
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [paidBy, setPaidBy] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!description.trim() || !amount || !paidBy) return
    addExpense({
      description: description.trim(),
      amount: parseFloat(amount),
      paidBy,
    })
    setDescription('')
    setAmount('')
    setPaidBy('')
  }

  if (!group) return null

  return (
    <div className="max-w-lg mx-auto mt-10 p-6">
      <h1 className="text-2xl font-bold mb-6">{group.name}</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-4 mb-6">
        <h2 className="font-semibold mb-3">Add Expense</h2>
        <div className="flex flex-col gap-2">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            aria-label="Description"
            className="border rounded px-3 py-2"
          />
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
            aria-label="Amount"
            min="0"
            step="0.01"
            className="border rounded px-3 py-2"
          />
          <select
            value={paidBy}
            onChange={(e) => setPaidBy(e.target.value)}
            aria-label="Paid by"
            className="border rounded px-3 py-2"
          >
            <option value="">Paid by…</option>
            {group.members.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700"
          >
            Add
          </button>
        </div>
      </form>

      <div className="bg-white rounded-lg shadow divide-y">
        {group.expenses.length === 0 && (
          <p className="p-4 text-gray-500 text-sm">No expenses yet.</p>
        )}
        {group.expenses.map((expense) => (
          <div key={expense.id} className="p-4 flex justify-between items-start">
            <div>
              <p className="font-medium">{expense.description}</p>
              <p className="text-sm text-gray-500">
                Paid by {expense.paidBy} · {new Date(expense.date).toLocaleDateString()}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-semibold">${expense.amount.toFixed(2)}</span>
              <button
                aria-label="Delete"
                onClick={() => deleteExpense(expense.id)}
                className="text-gray-400 hover:text-red-500"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>

      {group.expenses.length > 0 && (
        <button
          onClick={onSettleUp}
          className="mt-6 w-full bg-green-600 text-white py-2 rounded font-medium hover:bg-green-700"
        >
          Settle Up
        </button>
      )}
    </div>
  )
}
