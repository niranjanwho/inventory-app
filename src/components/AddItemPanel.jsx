import { useState } from 'react'
import styles from './AddItemPanel.module.css'

export default function AddItemPanel({ categories, addItem, showToast, onCancel }) {
  const [name, setName] = useState('')
  const [catId, setCatId] = useState('')
  const [qty, setQty] = useState('')

  const handleAdd = () => {
    if (!name.trim()) return showToast('Enter an item name')
    if (!catId) return showToast('Select a category')
    const result = addItem({ name: name.trim(), catId: Number(catId), qty: Number(qty) || 0 })
    if (result.error) return showToast(result.error)
    showToast(`Item "${name.trim()}" added`)
    setName('')
    setCatId('')
    setQty('')
    onCancel()
  }

  return (
    <div className={styles.formCard}>
      <div className={styles.sectionTitle}>New Item</div>

      <div className={styles.formRow}>
        <div className={styles.field}>
          <label>Item Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. USB-C Cable"
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
        </div>
        <div className={styles.field}>
          <label>Category</label>
          <select value={catId} onChange={(e) => setCatId(e.target.value)}>
            <option value="">Select a category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.field}>
          <label>Initial Quantity</label>
          <input
            type="number"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            placeholder="e.g. 50"
            min={0}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
        </div>
        <div className={styles.field} />
      </div>

      <div className={styles.actions}>
        <button className={styles.cancelBtn} onClick={onCancel}>Cancel</button>
        <button className={styles.primaryBtn} onClick={handleAdd}>Add Item</button>
      </div>
    </div>
  )
}