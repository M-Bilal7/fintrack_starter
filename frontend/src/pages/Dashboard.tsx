import React, { useEffect, useState } from 'react'
import { api } from '../services/api'

type Expense = {
  id: number
  amount: string
  category: string
  date: string
  note: string
}

export default function Dashboard() {
  const [items, setItems] = useState<Expense[]>([])
  const [form, setForm] = useState({ amount: '', category: 'other', date: '', note: '' })

  async function load() {
    const { data } = await api.get('/expenses/')
    setItems(data)
  }

  async function add(e: React.FormEvent) {
    e.preventDefault()
    await api.post('/expenses/', form)
    setForm({ amount: '', category: 'other', date: '', note: '' })
    load()
  }

  useEffect(() => { load() }, [])

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <h2>Dashboard</h2>
      <form onSubmit={add} style={{ display: 'grid', gap: 8, maxWidth: 420 }}>
        <input placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
          <option value="food">Food</option>
          <option value="transport">Transport</option>
          <option value="entertainment">Entertainment</option>
          <option value="utilities">Utilities</option>
          <option value="other">Other</option>
        </select>
        <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
        <input placeholder="Note" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} />
        <button type="submit">Add Expense</button>
      </form>

      <div>
        <h3>Your Expenses</h3>
        <ul>
          {items.map(x => (
            <li key={x.id}>
              {x.date} — {x.category} — {x.amount} — {x.note}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
