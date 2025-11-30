
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login, register } from '../services/auth'
import { useToast } from '../components/Toast'
import { motion } from 'framer-motion'

function SignupForm({onSuccess}){
  const [form, setForm] = useState({name:'', email:'', password:'', role:'Borrower'})
  const [loading, setLoading] = useState(false)
  const toast = useToast()
  async function submit(e){
    e.preventDefault()
    if(!form.name || !form.email || !form.password) return toast.push('Please fill all fields','error')
    if(form.password.length < 6) return toast.push('Password must be at least 6 characters','error')
    setLoading(true)
    try{
      await register(form)
      toast.push('Registered and signed in','success')
      onSuccess()
    }catch(err){ toast.push(err.message || 'Registration failed','error') }
    setLoading(false)
  }
  return (
    <form onSubmit={submit} className="card" style={{maxWidth:480}}>
      <h3>Register</h3>
      <div className="form-row"><label>Name</label><input className="input" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} /></div>
      <div className="form-row"><label>Email</label><input className="input" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} /></div>
      <div className="form-row"><label>Password</label><input className="input" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} /></div>
      <div className="form-row"><label>Role</label><select className="input" value={form.role} onChange={e=>setForm({...form, role:e.target.value})}><option>Borrower</option><option>Lender</option><option>Admin</option><option>Analyst</option></select></div>
      <div style={{display:'flex',gap:8}}>
        <button className="btn" type="submit" disabled={loading}>{loading ? 'Please wait...' : 'Register & Sign in'}</button>
      </div>
    </form>
  )
}

function LoginForm({onSuccess}){
  const [form, setForm] = useState({email:'', password:''})
  const [loading, setLoading] = useState(false)
  const toast = useToast()
  async function submit(e){
    e.preventDefault()
    if(!form.email || !form.password) return toast.push('Please fill email and password','error')
    setLoading(true)
    try{
      await login(form)
      toast.push('Signed in','success')
      onSuccess()
    }catch(err){ toast.push(err.message || 'Sign in failed','error') }
    setLoading(false)
  }
  return (
    <form onSubmit={submit} className="card" style={{maxWidth:480}}>
      <h3>Sign in</h3>
      <div className="form-row"><label>Email</label><input className="input" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} type="email" /></div>
      <div className="form-row"><label>Password</label><input className="input" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} type="password" /></div>
      <div style={{display:'flex',gap:8}}>
        <button className="btn" type="submit" disabled={loading}>{loading ? 'Signing...' : 'Sign in'}</button>
      </div>
    </form>
  )
}

export default function AuthPage(){
  const nav = useNavigate()
  const onSuccess = () => nav('/dashboard')
  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} style={{display:'flex',gap:20,alignItems:'flex-start',paddingTop:20,flexWrap:'wrap'}}>
      <LoginForm onSuccess={onSuccess} />
      <SignupForm onSuccess={onSuccess} />
    </motion.div>
  )
}
