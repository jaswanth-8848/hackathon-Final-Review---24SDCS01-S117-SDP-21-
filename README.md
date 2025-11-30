Loan Management Frontend (demo)
---------------------------------

How to run:
1. unzip or extract the project folder
2. open terminal in the project folder
3. run: npm install
4. run: npm run dev
5. Open the URL that Vite prints (typically http://localhost:5173)

Notes:
- This is a frontend-only demo. No backend server. All data is stored in your browser's localStorage.
- Login is mocked; pick a role (Borrower, Lender, Admin, Analyst).
- Lender can create loans and record payments. Borrower can pay loans. Analyst sees simple reports.



v3: Added animations (Framer Motion) and charts (Recharts). Run `npm install` to fetch new packages.


v4: Full CRUD, auth, validation, toasts, smooth routing, and role-based dashboards. Run `npm install` then `npm run dev`.
