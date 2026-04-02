import { useState } from 'react'
import HomeView from './views/HomeView'
import DashboardView from './views/DashboardView'
import SettlementView from './views/SettlementView'

export default function App() {
  const [view, setView] = useState('home')
  const [groupId, setGroupId] = useState(null)

  function handleGroupCreated(id) {
    setGroupId(id)
    setView('dashboard')
  }

  if (view === 'settlement') {
    return <SettlementView groupId={groupId} onBack={() => setView('dashboard')} />
  }

  if (view === 'dashboard') {
    return <DashboardView groupId={groupId} onSettleUp={() => setView('settlement')} />
  }

  return <HomeView onGroupCreated={handleGroupCreated} />
}
