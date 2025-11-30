// Mock loan data and helpers stored in localStorage
const LOANS_KEY = 'lm_loans_v1'

// default sample loans
const defaultLoans = [
  {
    id: 'LN1',
    borrower: 'Alice',
    lender: 'LenderCo',
    principal: 10000,
    rate: 10, // annual %
    termMonths: 12,
    startDate: '2025-01-01',
    payments: [] // {date, amount, interestPortion, principalPortion}
  },
  {
    id: 'LN2',
    borrower: 'Bob',
    lender: 'LenderCo',
    principal: 5000,
    rate: 12,
    termMonths: 6,
    startDate: '2025-06-01',
    payments: []
  }
]

function read(){
  const raw = localStorage.getItem(LOANS_KEY)
  if(!raw){ localStorage.setItem(LOANS_KEY, JSON.stringify(defaultLoans)); return defaultLoans }
  return JSON.parse(raw)
}
function write(list){ localStorage.setItem(LOANS_KEY, JSON.stringify(list)) }

export function listLoans(){ return read() }
export function getLoan(id){ return read().find(l=>l.id===id) }
export function createLoan(loan){
  const all = read()
  loan.id = 'LN' + (Math.floor(Math.random()*9000)+1000)
  loan.payments = []
  all.unshift(loan)
  write(all)
  return loan
}
export function recordPayment(loanId, amount, dateStr){
  const all = read()
  const loan = all.find(l=>l.id===loanId)
  if(!loan) throw new Error('Loan not found')
  // compute simple monthly interest portion (simple amortization not exact)
  const monthlyRate = (loan.rate/100)/12
  const interestPortion = +(loan.principal * monthlyRate).toFixed(2)
  const principalPortion = +(amount - interestPortion).toFixed(2)
  loan.principal = +(loan.principal - principalPortion).toFixed(2)
  loan.payments.push({ date: dateStr, amount, interestPortion, principalPortion })
  write(all)
  return loan
}
