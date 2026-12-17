import { useMemo, useState } from 'react'
import './App.css'

const initialTransactions = [
  { id: 1, name: 'Whole Foods Market', category: 'Groceries', date: '2026-12-14', amount: -86.40, icon: 'basket' },
  { id: 2, name: 'Salary', category: 'Income', date: '2026-12-12', amount: 4200.00, icon: 'briefcase' },
  { id: 3, name: 'Spotify', category: 'Entertainment', date: '2026-12-11', amount: -12.99, icon: 'music' },
  { id: 4, name: 'Uber', category: 'Transport', date: '2026-12-10', amount: -24.50, icon: 'car' },
  { id: 5, name: 'Apartment Rent', category: 'Housing', date: '2026-12-01', amount: -1450.00, icon: 'home' },
  { id: 6, name: 'Coffee House', category: 'Dining', date: '2026-12-09', amount: -8.75, icon: 'coffee' },
]

const categoryColors = {
  Groceries: '#6a74ff',
  Income: '#45a875',
  Entertainment: '#ef7ba8',
  Transport: '#f3a84a',
  Housing: '#4ca4d8',
  Dining: '#d18bea',
  Shopping: '#e46f66',
  Utilities: '#8c96a8',
}

const budgets = {
  Groceries: 400,
  Entertainment: 50,
  Transport: 100,
  Housing: 1500,
  Dining: 150,
  Shopping: 200,
  Utilities: 150,
}

function Icon({ name, size = 20 }) {
  const icons = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    wallet: <><path d="M4 7.5V6a2 2 0 0 1 2-2h11v4"/><rect x="3" y="7" width="18" height="13" rx="3"/><path d="M16 12h5v4h-5a2 2 0 0 1 0-4Z"/></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
    target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.6V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L7.6 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 6.4 14H6v-2.6h.4A1.7 1.7 0 0 0 8 10.4a1.7 1.7 0 0 0-.3-1.9L7.6 8l1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 12.4 5v-.2H15V5a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 8l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1H21v2.6h-.4A1.7 1.7 0 0 0 19.4 15Z"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    basket: <><path d="m5 10 2-5m12 5-2-5M3 10h18l-2 10H5L3 10Z"/><path d="M9 14v2m6-2v2"/></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/></>,
    music: <><path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></>,
    car: <><path d="M5 17H3v-5l2-5h14l2 5v5h-2M5 17v2m14-2v2"/><path d="M6 12h12M7 14h.01M17 14h.01"/></>,
    home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
    coffee: <><path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z"/><path d="M17 10h1a3 3 0 0 1 0 6h-2M7 4v2M11 4v2M15 4v2"/></>,
    chevron: <><path d="m9 18 6-6-6-6"/></>,
    trash: <><path d="M3 6h18M8 6V3h8v3M19 6l-1 15H6L5 6M10 10v7M14 10v7"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
}

const formatMoney = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)

const navItems = [
  { name: 'Overview', icon: 'grid' },
  { name: 'Transactions', icon: 'wallet' },
  { name: 'Analytics', icon: 'chart' },
  { name: 'Budgets', icon: 'target' },
]

function App() {
  const [transactions, setTransactions] = useState(initialTransactions)
  const [filter, setFilter] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [activeNav, setActiveNav] = useState('Overview')
  const [form, setForm] = useState({ name: '', category: 'Groceries', amount: '', date: '2026-12-15' })
  const [dark, setDark] = useState(false)

  const income = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0)
  const expenses = Math.abs(transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0))
  const balance = income - expenses

  const visibleTransactions = useMemo(() => {
    if (filter === 'All') return transactions
    if (filter === 'Income') return transactions.filter(t => t.amount > 0)
    return transactions.filter(t => t.amount < 0)
  }, [transactions, filter])

  const spentByCategory = useMemo(() => {
    const totals = {}
    transactions.filter(t => t.amount < 0).forEach(t => { totals[t.category] = (totals[t.category] || 0) + Math.abs(t.amount) })
    return totals
  }, [transactions])

  const categoryTotals = useMemo(
    () => Object.entries(spentByCategory).sort((a, b) => b[1] - a[1]),
    [spentByCategory]
  )

  function addTransaction(event) {
    event.preventDefault()
    const amount = Number(form.amount)
    if (!form.name.trim() || !amount) return
    setTransactions(prev => [{
      id: Date.now(),
      name: form.name.trim(),
      category: form.category,
      date: form.date,
      amount: form.category === 'Income' ? Math.abs(amount) : -Math.abs(amount),
      icon: form.category === 'Income' ? 'briefcase' : 'basket',
    }, ...prev])
    setForm({ name: '', category: 'Groceries', amount: '', date: '2026-12-15' })
    setShowModal(false)
  }

  function removeTransaction(id) {
    setTransactions(prev => prev.filter(t => t.id !== id))
  }

  
  const transactionsPanel = (
    <section className="panel transactions-panel">
      <div className="panel-header transaction-header">
        <div><p className="eyebrow">ACTIVITY</p><h2>{activeNav === 'Overview' ? 'Recent transactions' : 'All transactions'}</h2></div>
        <div className="filters">
          {['All', 'Income', 'Expenses'].map(item => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
      </div>
      <div className="transaction-list">
        {visibleTransactions.length === 0 && <p className="empty">No transactions to show</p>}
        {visibleTransactions.map(transaction => (
          <div className="transaction-row" key={transaction.id}>
            <div className="transaction-main">
              <div className="transaction-icon" style={{ color: categoryColors[transaction.category], background: `${categoryColors[transaction.category]}18` }}><Icon name={transaction.icon} /></div>
              <div><strong>{transaction.name}</strong><span>{transaction.category}</span></div>
            </div>
            <div className="transaction-date">{new Date(`${transaction.date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
            <strong className={transaction.amount > 0 ? 'amount income' : 'amount'}>{transaction.amount > 0 ? '+' : '-'}{formatMoney(Math.abs(transaction.amount))}</strong>
            <button className="delete-button" onClick={() => removeTransaction(transaction.id)} aria-label={`Delete ${transaction.name}`}><Icon name="trash" size={16} /></button>
          </div>
        ))}
      </div>
    </section>
  )

  return (
    <div className={dark ? 'app-shell dark' : 'app-shell'}>
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><span /><span /><span /></div><span>Montra</span></div>
        <nav>
          {navItems.map(item => (
            <button key={item.name} className={activeNav === item.name ? 'nav-item active' : 'nav-item'} onClick={() => setActiveNav(item.name)}>
              <Icon name={item.icon} /><span>{item.name}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item"><Icon name="settings" /><span>Settings</span></button>
          <div className="profile">
            <div className="avatar">AM</div>
            <div><strong>Alex Morgan</strong><small>Personal account</small></div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">December 2026</p>
            <h1>{activeNav}</h1>
          </div>
          <div className="top-actions">
            <button className="icon-button" onClick={() => setDark(!dark)} aria-label="Toggle dark mode">{dark ? '☀' : '☾'}</button>
            <button className="icon-button" aria-label="Search"><Icon name="search" /></button>
            <button className="icon-button notification" aria-label="Notifications"><Icon name="bell" /></button>
            <button className="add-button" onClick={() => setShowModal(true)}><Icon name="plus" size={18} /> Add transaction</button>
            <button className="icon-button theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle dark mode">{dark ? '☀' : '☾'}</button>
          </div>
        </header>

        {activeNav === 'Overview' && (
          <>
            <section className="summary-grid">
              <article className="summary-card balance-card">
                <div className="card-label"><span>Available balance</span><span className="more">•••</span></div>
                <strong className="balance">{formatMoney(balance)}</strong>
                <div className="trend"><span className="trend-badge">+8.2%</span><span>from last month</span></div>
              </article>
              <article className="summary-card">
                <div className="card-label"><span>Total income</span><div className="mini-icon income-icon">↗</div></div>
                <strong>{formatMoney(income)}</strong>
                <div className="progress"><div style={{ width: '72%' }} /></div>
              </article>
              <article className="summary-card">
                <div className="card-label"><span>Total expenses</span><div className="mini-icon expense-icon">↘</div></div>
                <strong>{formatMoney(expenses)}</strong>
                <div className="progress expense-progress"><div style={{ width: '48%' }} /></div>
              </article>
            </section>

            <section className="content-grid">
              <article className="panel spending-panel">
                <div className="panel-header">
                  <div><p className="eyebrow">MONTHLY</p><h2>Spending</h2></div>
                  <button className="period-button">December <span>⌄</span></button>
                </div>
                <div className="chart" aria-label="Spending chart">
                  <div className="chart-values"><span>$2k</span><span>$1.5k</span><span>$1k</span><span>$500</span><span>$0</span></div>
                  <div className="chart-area">
                    <div className="grid-lines"><i/><i/><i/><i/><i/></div>
                    <div className="bars">
                      {[42, 58, 36, 68, 51, 74, 46].map((height, i) => <div className="bar-wrap" key={i}><div className={i === 5 ? 'bar current' : 'bar'} style={{ height: `${height}%` }} /></div>)}
                    </div>
                    <div className="chart-labels"><span>Nov 18</span><span>Nov 25</span><span>Dec 2</span><span>Dec 9</span><span>Dec 16</span><span>Dec 23</span><span>Dec 30</span></div>
                  </div>
                </div>
              </article>

              <article className="panel categories-panel">
                <div className="panel-header"><div><p className="eyebrow">BREAKDOWN</p><h2>By category</h2></div><button className="dots">•••</button></div>
                <div className="category-list">
                  {categoryTotals.length ? categoryTotals.slice(0, 5).map(([category, total]) => (
                    <div className="category-row" key={category}>
                      <div className="category-name"><span className="category-dot" style={{ background: categoryColors[category] || '#8c96a8' }} /><span>{category}</span></div>
                      <strong>{formatMoney(total)}</strong>
                    </div>
                  )) : <p className="empty">No expenses yet</p>}
                </div>
              </article>
            </section>

            {transactionsPanel}
          </>
        )}

        {activeNav === 'Transactions' && transactionsPanel}

        {activeNav === 'Analytics' && (
          <section className="panel page-panel">
            <div className="panel-header"><div><p className="eyebrow">ANALYTICS</p><h2>Spending by category</h2></div></div>
            <div className="page-list">
              {categoryTotals.length ? categoryTotals.map(([category, total]) => (
                <div className="page-row" key={category}>
                  <div className="page-row-top">
                    <div className="category-name"><span className="category-dot" style={{ background: categoryColors[category] || '#8c96a8' }} /><span>{category}</span></div>
                    <strong>{formatMoney(total)} <small>({Math.round((total / expenses) * 100)}%)</small></strong>
                  </div>
                  <div className="progress"><div style={{ width: `${(total / expenses) * 100}%`, background: categoryColors[category] || '#8c96a8' }} /></div>
                </div>
              )) : <p className="empty">No expenses yet</p>}
            </div>
          </section>
        )}

        {activeNav === 'Budgets' && (
          <section className="panel page-panel">
            <div className="panel-header"><div><p className="eyebrow">BUDGETS</p><h2>Monthly limits</h2></div></div>
            <div className="page-list">
              {Object.entries(budgets).map(([category, limit]) => {
                const spent = spentByCategory[category] || 0
                const over = spent > limit
                return (
                  <div className="page-row" key={category}>
                    <div className="page-row-top">
                      <div className="category-name"><span className="category-dot" style={{ background: categoryColors[category] }} /><span>{category}</span></div>
                      <strong className={over ? 'over-budget' : ''}>{formatMoney(spent)} / {formatMoney(limit)}</strong>
                    </div>
                    <div className="progress"><div style={{ width: `${Math.min((spent / limit) * 100, 100)}%`, background: over ? '#e48a81' : '#62b493' }} /></div>
                  </div>
                )
              })}
            </div>
          </section>
        )}
      </main>

      {showModal && (
        <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setShowModal(false)}>
          <form className="modal" onSubmit={addTransaction}>
            <div className="modal-header"><div><p className="eyebrow">NEW ENTRY</p><h2>Add transaction</h2></div><button type="button" className="modal-close" onClick={() => setShowModal(false)}>×</button></div>
            <label>Name<input autoFocus value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Grocery store" /></label>
            <div className="form-row">
              <label>Category<select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{['Groceries','Income','Entertainment','Transport','Housing','Dining','Shopping','Utilities'].map(category => <option key={category}>{category}</option>)}</select></label>
              <label>Amount<input type="number" min="0.01" step="0.01" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="0.00" /></label>
            </div>
            <label>Date<input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></label>
            <button className="submit-button" type="submit">Add transaction</button>
          </form>
        </div>
      )}
    </div>
  )
}

export default App