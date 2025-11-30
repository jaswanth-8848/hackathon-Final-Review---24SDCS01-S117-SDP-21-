import React, { useEffect, useState } from 'react'
import { api } from '../../services/api'
import { getCurrentUser } from '../../services/auth'
import { useToast } from '../../components/Toast'
import { motion } from 'framer-motion'

export default function BorrowerPanel(){
  const user = getCurrentUser()
  const [loans, setLoans] = useState([])
  const [offers, setOffers] = useState([])
  const [loading,setLoading] = useState(false)
  const [applyForm,setApplyForm] = useState({principal:1000, rate:10, termMonths:12})
  const toast = useToast()
  useEffect(()=>{ load() },[])
  async function load(){ setLoading(true); try{ const [all,ofs] = await Promise.all([api.listLoans(), api.listOffers()]); setLoans(all.filter(l=>l.borrower === user.name)); setOffers(ofs); }catch(e){ toast.push(e.message,'error') } setLoading(false) }
  async function apply(e){ e.preventDefault(); if(!applyForm.principal) return toast.push('Enter principal','error'); try{ await api.createLoan({ borrower: user.name, lender: 'Marketplace', ...applyForm, startDate: new Date().toISOString().slice(0,10) }); toast.push('Loan application submitted','success'); setApplyForm({principal:1000, rate:10, termMonths:12}); load(); }catch(e){ toast.push(e.message,'error') } }
  async function pay(id){ const amt = prompt('Enter payment amount'); if(!amt) return; try{ await api.recordPayment(id, +amt, new Date().toISOString().slice(0,10)); toast.push('Payment recorded','success'); load() }catch(e){ toast.push(e.message,'error') } }
  async function applyToOffer(offerId){ if(!confirm('Apply to this offer?')) return; try{ await api.applyToOffer(offerId, user.name); toast.push('Applied to offer — loan created','success'); load() }catch(e){ toast.push(e.message,'error') } }
  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="card">
      <h3>Borrower — Apply & Track</h3>
      <div className="small">Apply to marketplace offers or request custom loan</div>

      <div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:12,marginTop:12}}>
        <div>
          <h4>Available Offers</h4>
          {loading ? <div className="small">Loading offers...</div> : (
            offers.map(o=>(
              <div key={o.id} className="card-small" style={{marginBottom:8}}>
                <div style={{display:'flex',justifyContent:'space-between'}}><strong>{o.title}</strong><div className="small">{o.lender}</div></div>
                <div className="small">Amount: {o.principal} • Rate: {o.rate}%</div>
                <div style={{marginTop:8}}>
                  <button className="btn" onClick={()=>applyToOffer(o.id)}>Apply</button>
                </div>
              </div>
            ))
          )}
          <h4 style={{marginTop:12}}>Your Loans</h4>
          {loans.map(l=>(
            <div key={l.id} className="card-small" style={{marginBottom:8}}>
              <div style={{display:'flex',justifyContent:'space-between'}}><strong>{l.id}</strong><div className="small">{l.startDate}</div></div>
              <div className="small">Principal: {l.principal} | Rate: {l.rate}%</div>
              <div style={{marginTop:8}}><button className="btn" onClick={()=>pay(l.id)}>Pay</button></div>
            </div>
          ))}
        </div>

        <div className="card-small">
          <h4>Quick Apply</h4>
          <form onSubmit={apply}>
            <input className="input" type="number" value={applyForm.principal} onChange={e=>setApplyForm({...applyForm, principal:+e.target.value})} />
            <input className="input" type="number" value={applyForm.rate} onChange={e=>setApplyForm({...applyForm, rate:+e.target.value})} />
            <input className="input" type="number" value={applyForm.termMonths} onChange={e=>setApplyForm({...applyForm, termMonths:+e.target.value})} />
            <div style={{marginTop:8}}><button className="btn" type="submit">Request Loan</button></div>
          </form>
        </div>
      </div>
    </motion.div>
  )
}
