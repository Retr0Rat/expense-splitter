import { useState } from 'react'
import { createGroup } from '../storage'

export default function HomeView({ onGroupCreated }) {
  const [groupName, setGroupName] = useState('')
  const [members, setMembers] = useState(['', ''])

  function addMember() {
    setMembers([...members, ''])
  }

  function removeMember(index) {
    setMembers(members.filter((_, i) => i !== index))
  }

  function updateMember(index, value) {
    setMembers(members.map((m, i) => (i === index ? value : m)))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const trimmedName = groupName.trim()
    const trimmedMembers = members.map((m) => m.trim()).filter(Boolean)
    if (!trimmedName || trimmedMembers.length < 2) return
    const group = createGroup(trimmedName, trimmedMembers)
    onGroupCreated(group.id)
  }

  return (
    <div className="max-w-md mx-auto mt-16 p-6 bg-white rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6">Create a Group</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1" htmlFor="group-name">
            Group name
          </label>
          <input
            id="group-name"
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            className="w-full border rounded px-3 py-2"
            placeholder="e.g. Trip to Vegas"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Members</label>
          {members.map((member, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                value={member}
                onChange={(e) => updateMember(index, e.target.value)}
                className="flex-1 border rounded px-3 py-2"
                placeholder={`Member ${index + 1}`}
                aria-label={`Member ${index + 1}`}
              />
              {members.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeMember(index)}
                  className="text-red-500 px-2"
                  aria-label={`Remove member ${index + 1}`}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addMember}
            className="text-sm text-blue-600 hover:underline"
          >
            + Add member
          </button>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700"
        >
          Create Group
        </button>
      </form>
    </div>
  )
}
