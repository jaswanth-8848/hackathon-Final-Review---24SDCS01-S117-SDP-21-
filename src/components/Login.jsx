import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../services/auth'

export default function Login(){
  const [name, setName] = useState('')
  const [role, setRole] = useState('Borrower')
  const nav = useNavigate()
  function submit(e){
    e.preventDefault()
    if(!name) return alert('Enter a name')
    login({ name, role })
    nav('/dashboard')
  }
  return (
    <div className="card" style={{maxWidth:480, margin:'12px auto'}}>
      <h2>Sign in (demo)</h2>
      <form onSubmit={submit}>
        <div className="form-row">
          <label>Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Role</label>
          <select value={role} onChange={e=>setRole(e.target.value)}>
            <option>Borrower</option>
            <option>Lender</option>
            <option>Admin</option>
            <option>Analyst</option>
          </select>
        </div>
        <div style={{display:'flex',gap:8}}>
          <button className="btn" type="submit">Sign in</button>
          <button type="button" className="btn secondary" onClick={()=>{
            setName('Alice'); setRole('Borrower');
          }}>Try as Alice</button>
        </div>
      </form>
      <p className="small">This is a frontend-only demo: data saved in your browser.</p>
    </div>
  )
}
