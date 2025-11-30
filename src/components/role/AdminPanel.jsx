import React, { useEffect, useState } from 'react'
import { api } from '../../services/api'
import { useToast } from '../../components/Toast'
import { motion } from 'framer-motion'

export default function AdminPanel(){
  const [users, setUsers] = useState([])
  const [loans, setLoans] = useState([])
  const [offers, setOffers] = useState([])
  const [loading,setLoading] = useState(false)
  const toast = useToast()
  useEffect(()=>{ load() },[])
  async function load(){ setLoading(true); try{ const [u,l,o] = await Promise.all([api.listUsers(), api.listLoans(), api.listOffers()]); setUsers(u); setLoans(l); setOffers(o); }catch(e){ toast.push(e.message,'error') } setLoading(false) }
  async function removeUser(id){ if(!confirm('Delete user?')) return; try{ await api.deleteUser(id); toast.push('User deleted','success'); load() }catch(e){ toast.push(e.message,'error') } }
  async function removeLoan(id){ if(!confirm('Delete loan?')) return; try{ await api.deleteLoan(id); toast.push('Loan deleted','success'); load() }catch(e){ toast.push(e.message,'error') } }
  async function removeOffer(id){ if(!confirm('Delete offer?')) return; try{ await api.deleteOffer(id); toast.push('Offer deleted','success'); load() }catch(e){ toast.push(e.message,'error') } }
  async function editOffer(offer){ const title = prompt('Edit title', offer.title); if(title==null) return; try{ await api.updateOffer(offer.id, { title }); toast.push('Offer updated','success'); load() }catch(e){ toast.push(e.message,'error') } }
  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="card">
      <h3>Admin — Platform Management</h3>
      <div className="small">Manage users, loans, and offers</div>
      <div style={{marginTop:12}}>
        <h4>Users</h4>
        <table className="table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Action</th></tr></thead>
          <tbody>{users.map(u=>(<tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td><td><button className="btn secondary" onClick={()=>removeUser(u.id)}>Delete</button></td></tr>))}</tbody>
        </table>
      </div>

      <div style={{marginTop:12}}>
        <h4>Loans</h4>
        <table className="table"><thead><tr><th>ID</th><th>Borrower</th><th>Principal</th><th>Rate</th><th>Action</th></tr></thead>
          <tbody>{loans.map(l=>(<tr key={l.id}><td>{l.id}</td><td>{l.borrower}</td><td>{l.principal}</td><td>{l.rate}%</td><td><button className="btn secondary" onClick={()=>removeLoan(l.id)}>Delete</button></td></tr>))}</tbody>
        </table>
      </div>

      <div style={{marginTop:12}}>
        <h4>Offers</h4>
        <table className="table"><thead><tr><th>Title</th><th>Lender</th><th>Principal</th><th>Rate</th><th>Action</th></tr></thead>
          <tbody>{offers.map(o=>(<tr key={o.id}><td>{o.title}</td><td>{o.lender}</td><td>{o.principal}</td><td>{o.rate}%</td><td><button className="btn" onClick={()=>editOffer(o)}>Edit</button><button className="btn secondary" style={{marginLeft:8}} onClick={()=>removeOffer(o.id)}>Delete</button></td></tr>))}</tbody>
        </table>
      </div>
    </motion.div>
  )
}
