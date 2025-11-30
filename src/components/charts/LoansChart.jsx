
import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { motion } from 'framer-motion'

export default function LoansChart({ data }) {
  return (
    <motion.div initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="card">
      <h4 style={{marginTop:0}}>Outstanding Principal Trend</h4>
      <div style={{height:240}}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)"/>
            <XAxis dataKey="name" tick={{fill:'#9aa4b2'}}/>
            <YAxis tick={{fill:'#9aa4b2'}}/>
            <Tooltip />
            <Line type="monotone" dataKey="principal" stroke="#7c3aed" strokeWidth={3} dot={{r:2}} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
