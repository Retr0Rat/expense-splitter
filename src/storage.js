function key(id) {
  return `expense-splitter:group:${id}`
}

export function createGroup(name, members) {
  const group = {
    id: crypto.randomUUID(),
    name,
    members,
    expenses: [],
  }
  localStorage.setItem(key(group.id), JSON.stringify(group))
  return group
}

export function getGroup(id) {
  const raw = localStorage.getItem(key(id))
  return raw ? JSON.parse(raw) : null
}

export function addExpense(groupId, { description, amount, paidBy }) {
  const group = getGroup(groupId)
  const expense = {
    id: crypto.randomUUID(),
    description,
    amount,
    paidBy,
    date: new Date().toISOString(),
  }
  group.expenses.push(expense)
  localStorage.setItem(key(groupId), JSON.stringify(group))
  return expense
}

export function deleteExpense(groupId, expenseId) {
  const group = getGroup(groupId)
  group.expenses = group.expenses.filter((e) => e.id !== expenseId)
  localStorage.setItem(key(groupId), JSON.stringify(group))
}
