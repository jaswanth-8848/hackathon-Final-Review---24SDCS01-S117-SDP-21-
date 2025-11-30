import React from 'react'
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom'
import AuthPage from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import { getCurrentUser, logout } from './services/auth'
import { motion } from 'framer-motion'

function Protected({children}){
  const user = getCurrentUser()
  const loc = useLocation()
  if(!user) return <Navigate to="/" state={{from: loc}} replace />
  return children
}

export default function App(){
  const [user, setUser] = React.useState(getCurrentUser())

  React.useEffect(()=>{
    function onAuth(){ setUser(getCurrentUser()) }
    // custom event fired after login/logout/register
    window.addEventListener('lm_auth_change', onAuth)
    // also listen to storage event (other tabs)
    window.addEventListener('storage', onAuth)
    return ()=>{
      window.removeEventListener('lm_auth_change', onAuth)
      window.removeEventListener('storage', onAuth)
    }
  },[])

  return (
    <div className="app">
      <header className="header">
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div className="logo"><span className="dot" />LoanMaster</div>
          <div className="sublabel small">Demo</div>
        </div>
        <nav>
          {user ? (
            <>
              <span className="small">Hi, {user.name} ({user.role})</span>
              <button className="btn secondary" onClick={()=>{ logout(); /* trigger update via event in auth */ }}>Logout</button>
            </>
          ) : (
            <Link to="/">Sign in / Register</Link>
          )}
        </nav>
      </header>

      <main className="main">
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.25}}>
          <Routes>
            <Route path="/" element={<AuthPage />} />
            <Route path="/dashboard" element={<Protected><DashboardPage /></Protected>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </motion.div>
      </main>
      <footer className="footer">Demo app — not for production use.</footer>
    </div>
  )
}
