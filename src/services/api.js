
import { v4 as uuid } from 'uuid'
import { hashPassword } from '../utils/crypto'

const USERS_KEY = 'lm_users_v1'
const LOANS_KEY = 'lm_loans_v1'
const OFFERS_KEY = 'lm_offers_v1'


function delay(ms=500){ return new Promise(res=>setTimeout(res, ms)) }

function read(key, defaultVal){
  const raw = localStorage.getItem(key)
  if(!raw){ localStorage.setItem(key, JSON.stringify(defaultVal)); return defaultVal }
  try { return JSON.parse(raw) } catch { return defaultVal }
}
function write(key, val){ localStorage.setItem(key, JSON.stringify(val)) }

// Initialize with sample data if missing
(function init(){
  const users = read(USERS_KEY, null)
  if(!users || users.length===0){
    const sample = [
      { id:'U1', name:'Alice', role:'Borrower', email:'alice@example.com', pwdHash:null },
      { id:'U2', name:'LenderCo', role:'Lender', email:'lender@example.com', pwdHash:null },
      { id:'U3', name:'Admin', role:'Admin', email:'admin@example.com', pwdHash:null },
      { id:'U4', name:'Analyst', role:'Analyst', email:'analyst@example.com', pwdHash:null }
    ]
    write(USERS_KEY, sample)
  }
  const loans = read(LOANS_KEY, null)
  const offers = read(OFFERS_KEY, null)
  if(!offers || offers.length===0){ write(OFFERS_KEY, [{ id:'OF1', lender:'LenderCo', title:'Small business loan', principal:5000, rate:9, termMonths:12, details:'Fast approval' }]) }
  if(!loans || loans.length===0){
    write(LOANS_KEY, [
      { id:'LN1001', borrower:'Alice', lender:'LenderCo', principal:10000, rate:10, termMonths:12, startDate:'2025-01-01', payments:[] }
    ])
  }
})()

export const api = {
  // USERS
  async register({name,email,password,role}){
    await delay(600)
    const users = read(USERS_KEY, [])
    if(users.find(u=>u.email===email)) throw new Error('Email already registered')
    const pwdHash = await hashPassword(password)
    const user = { id: uuid(), name, email, role, pwdHash }
    users.push(user); write(USERS_KEY, users)
    const {pwdHash:_, ...publicUser} = user
    return publicUser
  },
  async login({email,password}){
    await delay(500)
    const users = read(USERS_KEY, [])
    const user = users.find(u=>u.email===email)
    if(!user) throw new Error('Invalid credentials')
    const h = await hashPassword(password)
    if(h !== user.pwdHash) throw new Error('Invalid credentials')
    const {pwdHash:_, ...publicUser} = user
    return publicUser
  },
  async listUsers(){ await delay(300); return read(USERS_KEY, []) },
  async deleteUser(id){ await delay(300); let users = read(USERS_KEY,[]); users=users.filter(u=>u.id!==id); write(USERS_KEY,users); return true },


  // OFFERS CRUD (marketplace offers created by lenders)
  async listOffers(){ await delay(250); return read(OFFERS_KEY, []) },
  async createOffer(payload){ await delay(300); const offers = read(OFFERS_KEY,[]); const offer = { id: 'OF' + Math.floor(Math.random()*900000 + 1000), ...payload }; offers.unshift(offer); write(OFFERS_KEY, offers); return offer },
  async updateOffer(id, patch){ await delay(250); const offers = read(OFFERS_KEY,[]); const idx = offers.findIndex(o=>o.id===id); if(idx===-1) throw new Error('Offer not found'); offers[idx] = {...offers[idx], ...patch}; write(OFFERS_KEY, offers); return offers[idx] },
  async deleteOffer(id){ await delay(200); let offers = read(OFFERS_KEY,[]); offers = offers.filter(o=>o.id!==id); write(OFFERS_KEY, offers); return true },
  async applyToOffer(offerId, applicantName){ await delay(300); const offers = read(OFFERS_KEY,[]); const offer = offers.find(o=>o.id===offerId); if(!offer) throw new Error('Offer not found'); // create loan representing the application/accepted loan
    const loans = read(LOANS_KEY,[]); const loan = { id:'LN' + Math.floor(Math.random()*900000 + 1000), borrower: applicantName, lender: offer.lender, principal: offer.principal, rate: offer.rate, termMonths: offer.termMonths, startDate: new Date().toISOString().slice(0,10), payments: [] }; loans.unshift(loan); write(LOANS_KEY, loans); return loan },
  // LOANS CRUD
  async listLoans(){ await delay(300); return read(LOANS_KEY, []) },
  async createLoan(payload){ await delay(400); const loans = read(LOANS_KEY,[]); const loan = { id: 'LN' + Math.floor(Math.random()*900000 + 1000), payments:[], ...payload }; loans.unshift(loan); write(LOANS_KEY, loans); return loan },
  async getLoan(id){ await delay(200); return read(LOANS_KEY,[]).find(l=>l.id===id) },
  async updateLoan(id, patch){ await delay(300); const loans = read(LOANS_KEY,[]); const idx = loans.findIndex(l=>l.id===id); if(idx===-1) throw new Error('Loan not found'); loans[idx] = {...loans[idx], ...patch}; write(LOANS_KEY, loans); return loans[idx] },
  async deleteLoan(id){ await delay(300); let loans = read(LOANS_KEY,[]); loans = loans.filter(l=>l.id!==id); write(LOANS_KEY, loans); return true },
  async recordPayment(loanId, amount, dateStr){
    await delay(350)
    const loans = read(LOANS_KEY,[])
    const loan = loans.find(l=>l.id===loanId)
    if(!loan) throw new Error('Loan not found')
    const monthlyRate = (loan.rate/100)/12
    const interestPortion = +(loan.principal * monthlyRate).toFixed(2)
    const principalPortion = +(amount - interestPortion).toFixed(2)
    loan.principal = +(loan.principal - principalPortion).toFixed(2)
    loan.payments = loan.payments || []
    loan.payments.push({ date: dateStr, amount, interestPortion, principalPortion, id: 'P' + Math.floor(Math.random()*90000) })
    write(LOANS_KEY, loans)
    return loan
  }
}
