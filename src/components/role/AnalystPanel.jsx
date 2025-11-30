
import React, { useEffect, useState } from 'react'
import { api } from '../../services/api'
import { useToast } from '../../components/Toast'
import LoansChart from '../charts/LoansChart'
import { motion } from 'framer-motion'

export default function AnalystPanel(){
  const [loans, setLoans] = useState([])
  const [loading,setLoading] = useState(false)
  const toast = useToast()
  useEffect(()=>{ load() },[])
  async function load(){ setLoading(true); try{ const l = await api.listLoans(); setLoans(l) }catch(e){ toast.push(e.message,'error') } setLoading(false) }
  const totalPrincipal = loans.reduce((s,l)=>s + Number(l.principal||0),0)
  const avgRate = (loans.reduce((s,l)=>s + Number(l.rate||0),0) / Math.max(1, loans.length)).toFixed(2)
  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} className="card">
      <h3>Analyst — Reports</h3>
      <div className="kpis" style={{marginTop:12}}>
        <div className="kpi card-small"><h4>Total Principal</h4><div style={{fontWeight:700}}>{totalPrincipal}</div></div>
        <div className="kpi card-small"><h4>Average Rate</h4><div style={{fontWeight:700}}>{avgRate}%</div></div>
      </div>
      <div style={{marginTop:12}}>
        <LoansChart data={loans.map(l=>({name:l.id, principal:Number(l.principal||0)}))} />
      </div>
    </motion.div>
  )
}
