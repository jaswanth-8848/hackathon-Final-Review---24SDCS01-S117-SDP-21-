
import React from 'react'
import { getCurrentUser } from '../services/auth'
import AdminPanel from '../components/role/AdminPanel'
import LenderPanel from '../components/role/LenderPanel'
import BorrowerPanel from '../components/role/BorrowerPanel'
import AnalystPanel from '../components/role/AnalystPanel'

export default function DashboardPage(){
  const user = getCurrentUser()
  return (
    <div>
      <h2 className="card">Dashboard</h2>
      <div className="card">
        <strong>Welcome, {user.name}</strong>
        <div className="small">Role: {user.role}</div>
      </div>
      {user.role === 'Admin' && <AdminPanel />}
      {user.role === 'Lender' && <LenderPanel />}
      {user.role === 'Borrower' && <BorrowerPanel />}
      {user.role === 'Analyst' && <AnalystPanel />}
    </div>
  )
}
