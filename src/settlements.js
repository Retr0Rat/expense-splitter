export function calculateSettlements(group) {
  if (group.expenses.length === 0) return []

  const n = group.members.length
  const balance = {}
  group.members.forEach((m) => (balance[m] = 0))

  for (const expense of group.expenses) {
    const share = expense.amount / n
    balance[expense.paidBy] += expense.amount
    group.members.forEach((m) => (balance[m] -= share))
  }

  const creditors = []
  const debtors = []
  for (const [person, amount] of Object.entries(balance)) {
    const rounded = Math.round(amount * 100) / 100
    if (rounded > 0) creditors.push({ person, amount: rounded })
    else if (rounded < 0) debtors.push({ person, amount: -rounded })
  }

  const settlements = []
  let ci = 0
  let di = 0
  while (ci < creditors.length && di < debtors.length) {
    const credit = creditors[ci]
    const debt = debtors[di]
    const transfer = Math.min(credit.amount, debt.amount)
    settlements.push({ from: debt.person, to: credit.person, amount: Math.round(transfer * 100) / 100 })
    credit.amount -= transfer
    debt.amount -= transfer
    if (credit.amount === 0) ci++
    if (debt.amount === 0) di++
  }

  return settlements
}
