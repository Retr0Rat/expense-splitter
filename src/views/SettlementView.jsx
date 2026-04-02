import { useGroup } from '../hooks/useGroup'
import { calculateSettlements } from '../settlements'

export default function SettlementView({ groupId, onBack }) {
  const { group } = useGroup(groupId)
  const settlements = calculateSettlements(group)

  return (
    <div className="max-w-lg mx-auto mt-10 p-6">
      <h1 className="text-2xl font-bold mb-6">Settle Up</h1>

      <div className="bg-white rounded-lg shadow divide-y mb-6">
        {settlements.length === 0 && (
          <p className="p-4 text-gray-500 text-sm">All settled up!</p>
        )}
        {settlements.map((s, i) => (
          <div key={i} className="p-4">
            <span>{s.from} pays {s.to} ${s.amount.toFixed(2)}</span>
          </div>
        ))}
      </div>

      <button
        onClick={onBack}
        className="w-full border border-gray-300 py-2 rounded font-medium hover:bg-gray-50"
      >
        Back
      </button>
    </div>
  )
}
