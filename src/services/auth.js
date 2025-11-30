
import { api } from './api'
const USER_KEY = 'lm_session_v1'
export async function register({name,email,password,role}){
  const user = await api.register({name,email,password,role})
  localStorage.setItem(USER_KEY, JSON.stringify(user)); window.dispatchEvent(new Event('lm_auth_change'))
  return user
}
export async function login({email,password}){
  const user = await api.login({email,password})
  localStorage.setItem(USER_KEY, JSON.stringify(user)); window.dispatchEvent(new Event('lm_auth_change'))
  return user
}
export function logout(){ localStorage.removeItem(USER_KEY); window.dispatchEvent(new Event('lm_auth_change')) }
export function getCurrentUser(){ try { return JSON.parse(localStorage.getItem(USER_KEY)) } catch { return null } }
