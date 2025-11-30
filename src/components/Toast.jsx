
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ToastContext = React.createContext(null)

export function useToast(){ return React.useContext(ToastContext) }

export function ToastProvider({children}){
  const [toasts, setToasts] = React.useState([])
  function push(msg, type='info', ttl=3500){
    const id = Date.now() + Math.random()
    setToasts(t=>[...t,{id,msg,type}])
    setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)), ttl)
  }
  return (
    <ToastContext.Provider value={{push}}>
      {children}
      <div style={{position:'fixed',right:20,top:20,zIndex:9999}}>
        <AnimatePresence>
          {toasts.map(t=>(
            <motion.div key={t.id} initial={{opacity:0, y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} style={{marginBottom:8,background: t.type==='error' ? '#7f1d1d' : '#063c30', color:'white', padding:'10px 14px', borderRadius:8, boxShadow:'0 6px 18px rgba(2,6,23,0.6)'}}>
              <div style={{fontWeight:600,fontSize:14}}>{t.type === 'error' ? 'Error' : 'Success'}</div>
              <div style={{fontSize:13, opacity:0.95}}>{t.msg}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}
export default ToastContext
