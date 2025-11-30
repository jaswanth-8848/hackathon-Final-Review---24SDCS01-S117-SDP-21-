import React, { useState, useEffect } from 'react'
import { api } from '../../services/api'
import { useToast } from '../../components/Toast'
import LoansChart from '../../components/charts/LoansChart'
import { motion } from 'framer-motion'

export default function LenderPanel(){
  const [loans, setLoans] = useState([])
  const [offers, setOffers] = useState([])
  const [form, setForm] = useState({ borrower:'', principal:1000, rate:10, termMonths:12 })
  const [offerForm, setOfferForm] = useState({ title:'', principal:1000, rate:10, termMonths:12 })
  const [loading,setLoading] = useState(false)
  const toast = useToast()
  useEffect(()=>{ load() },[])
  async function load(){ setLoading(true); try{ const [l,o] = await Promise.all([api.listLoans(), api.listOffers()]); setLoans(l); setOffers(o); }catch(e){ toast.push(e.message,'error') } setLoading(false) }
  async function submitLoan(e){ e.preventDefault(); if(!form.borrower || !form.principal) return toast.push('Fill required fields','error'); try{ await api.createLoan({...form, lender:'You (Lender)', startDate: new Date().toISOString().slice(0,10)}); toast.push('Loan created','success'); setForm({ borrower:'', principal:1000, rate:10, termMonths:12 }); load(); }catch(e){ toast.push(e.message,'error') } }
  async function submitOffer(e){ e.preventDefault(); if(!offerForm.title || !offerForm.principal) return toast.push('Fill required fields','error'); try{ await api.createOffer({...offerForm, lender:'You (Lender)'}); toast.push('Offer published','success'); setOfferForm({ title:'', principal:1000, rate:10, termMonths:12 }); load(); }catch(e){ toast.push(e.message,'error') } }
  async function removeLoan(id){ if(!confirm('Delete loan?')) return; try{ await api.deleteLoan(id); toast.push('Loan deleted','success'); load() }catch(e){ toast.push(e.message,'error') } }
  async function removeOffer(id){ if(!confirm('Delete offer?')) return; try{ await api.deleteOffer(id); toast.push('Offer deleted','success'); load() }catch(e){ toast.push(e.message,'error') } }
  async function pay(id){ const amt = prompt('Enter payment amount'); if(!amt) return; try{ await api.recordPayment(id, +amt, new Date().toISOString().slice(0,10)); toast.push('Payment recorded','success'); load() }catch(e){ toast.push(e.message,'error') } }
  async function editOffer(o){ const title = prompt('Edit offer title', o.title); if(title==null) return; try{ await api.updateOffer(o.id, { title }); toast.push('Offer updated','success'); load() }catch(e){ toast.push(e.message,'error') } }
  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="card">
      <h3>Lender — Manage Loans & Offers</h3>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        <form onSubmit={submitLoan} className="card-small">
          <h4>Create Loan (direct)</h4>
          <input className="input" placeholder="Borrower name" value={form.borrower} onChange={e=>setForm({...form, borrower:e.target.value})} />
          <input className="input" type="number" placeholder="Principal" value={form.principal} onChange={e=>setForm({...form, principal:+e.target.value})} />
          <input className="input" type="number" placeholder="Rate (%)" value={form.rate} onChange={e=>setForm({...form, rate:+e.target.value})} />
          <div style={{marginTop:8}}><button className="btn" type="submit">Create Loan</button></div>
        </form>

        <form onSubmit={submitOffer} className="card-small">
          <h4>Publish Offer</h4>
          <input className="input" placeholder="Offer title" value={offerForm.title} onChange={e=>setOfferForm({...offerForm, title:e.target.value})} />
          <input className="input" type="number" placeholder="Principal" value={offerForm.principal} onChange={e=>setOfferForm({...offerForm, principal:+e.target.value})} />
          <input className="input" type="number" placeholder="Rate (%)" value={offerForm.rate} onChange={e=>setOfferForm({...offerForm, rate:+e.target.value})} />
          <div style={{marginTop:8}}><button className="btn" type="submit">Publish Offer</button></div>
        </form>
      </div>

      <div style={{marginTop:12,display:'grid',gridTemplateColumns:'2fr 1fr',gap:12}}>
        <div>
          <h4>Active Loans</h4>
          {loading ? <div className="small">Loading...</div> : (
            <table className="table">
              <thead><tr><th>ID</th><th>Borrower</th><th>Principal</th><th>Rate</th><th>Actions</th></tr></thead>
              <tbody>{loans.map(l=>(<tr key={l.id}><td>{l.id}</td><td>{l.borrower}</td><td>{l.principal}</td><td>{l.rate}%</td><td><button className="btn" onClick={()=>pay(l.id)}>Pay</button><button className="btn secondary" style={{marginLeft:8}} onClick={()=>removeLoan(l.id)}>Delete</button></td></tr>))}</tbody>
            </table>
          )}
        </div>
        <div>
          <h4>Offers</h4>
          <div className="small">Manage your published offers</div>
          <div style={{marginTop:8}}>
            {offers.map(o=>(
              <div key={o.id} className="card-small" style={{marginBottom:8}}>
                <div style={{display:'flex',justifyContent:'space-between'}}><strong>{o.title}</strong><div className="small">{o.lender}</div></div>
                <div className="small">Amount: {o.principal} • Rate: {o.rate}%</div>
                <div style={{marginTop:8}}>
                  <button className="btn" onClick={()=>editOffer(o)}>Edit</button>
                  <button className="btn secondary" style={{marginLeft:8}} onClick={()=>removeOffer(o.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
          <div style={{marginTop:12}}><LoansChart data={loans.map(l=>({name:l.id, principal:Number(l.principal||0)}))} /></div>
        </div>
      </div>
    </motion.div>
  )
}
