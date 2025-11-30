import { motion } from 'framer-motion'

import React from 'react'
import { getCurrentUser, logout } from './services/auth'
import AdminPanel from './components/role/AdminPanel'
import LenderPanel from './components/role/LenderPanel'
import BorrowerPanel from './components/role/BorrowerPanel'
import AnalystPanel from './components/role/AnalystPanel'
import { listLoans } from './services/data'

export default function Dashboard(){
  const user = getCurrentUser()
  const loans = listLoans()
  // quick KPIs
  const totalLoans = loans.length
  const totalPrincipal = loans.reduce((s,l)=>s + Number(l.principal||0),0)
  const avgRate = (loans.reduce((s,l)=>s + Number(l.rate||0),0) / Math.max(1, loans.length)).toFixed(2)

  return (
    <div>
      <motion.div className="hero card" initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} transition={{duration:0.5}}>
        <div>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <div className="logo"><span className="dot" />LoanMaster</div>
            <div className="sublabel">Loan Management Platform — Demo</div>
          </div>
          <h2 style={{margin:'10px 0 6px'}}>Welcome back, {user.name}.</h2>
          <div className="small">Role: <span className="badge">{user.role}</span></div>
        </div>
        <div style={{textAlign:'right'}}>
          <div className="sublabel">Quick actions</div>
          <div style={{display:'flex',gap:8,marginTop:10}}>
            <button className="btn" onClick={()=>window.location='/dashboard'}>Overview</button>
            <button className="btn secondary" onClick={()=>{
              logout(); window.location='/';
            }}>Sign out</button>
          </div>
        </div>
      </div>

      <div className="kpis">
        <div className="kpi card-small">
          <h3>Total Loans</h3>
          <p>{totalLoans}</p>
          <div className="sublabel">Active loan records</div>
        </div>
        <div className="kpi card-small">
          <h3>Total Principal</h3>
          <p>{totalPrincipal}</p>
          <div className="sublabel">Sum of remaining principal</div>
        </div>
        <div className="kpi card-small">
          <h3>Average Rate</h3>
          <p>{avgRate}%</p>
          <div className="sublabel">Weighted average</div>
        </div>
        <div className="kpi card-small">
          <h3>Recent Payments</h3>
          <p>{loans.reduce((s,l)=>s + (l.payments?.length||0),0)}</p>
          <div className="sublabel">Transactions recorded</div>
        </div>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:12,marginTop:16}}>
        <div className="card">
          <h3>Activity Feed</h3>
          <div className="small" style={{marginBottom:8}}>Latest loan creations and payments</div>
          <table className="table">
            <thead><tr><th>Date</th><th>Type</th><th>Loan</th><th>Amount</th></tr></thead>
            <tbody>
              {loans.flatMap(l=> (l.payments||[]).map(p=>({date:p.date,type:'Payment',loan:l.id,amount:p.amount}))).slice(-8).reverse().map((r,i)=>(
                <tr key={i}><td>{r.date}</td><td>{r.type}</td><td>{r.loan}</td><td>{r.amount}</td></tr>
              ))}
              {loans.slice(0,8).map((l,i)=>(
                <tr key={'c'+i}><td>{l.startDate}</td><td>Loan</td><td>{l.id}</td><td>{l.principal}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3>Role Quick Links</h3>
          <div style={{display:'flex',flexDirection:'column',gap:8,marginTop:8}}>
            {user.role === 'Lender' && <button className="btn" onClick={()=>window.scrollTo({top:9999,behavior:'smooth'})}>Create Loan</button>}
            {user.role === 'Borrower' && <button className="btn" onClick={()=>window.scrollTo({top:9999,behavior:'smooth'})}>View My Loans</button>}
            {user.role === 'Analyst' && <button className="btn" onClick={()=>alert('Exporting report... (demo)')}>Export CSV</button>}
            {user.role === 'Admin' && <button className="btn" onClick={()=>alert('Open user management (demo)')}>Manage Users</button>}
            <button className="btn secondary" onClick={()=>alert('Open help (demo)')}>Help & Docs</button>
          </div>
        </div>
      </div>

      <div style={{marginTop:16}}>
        {user.role === 'Admin' && <AdminPanel />}
        {user.role === 'Lender' && <LenderPanel />}
        {user.role === 'Borrower' && <BorrowerPanel />}
        {user.role === 'Analyst' && <AnalystPanel />}
      </div>
    </div>
  )
}
