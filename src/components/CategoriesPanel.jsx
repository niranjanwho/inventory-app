import { useState } from 'react'
import { pct, barColor } from '../utils/helpers'
import styles from './CategoriesPanel.module.css'

export default function CategoriesPanel({ categories, items, addCategory, updateCategory, showToast, onFilterSelect }) {
  const [name, setName] = useState('')
  const [capacity, setCapacity] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')
  const [editCapacity, setEditCapacity] = useState('')

  const getCatUsed = (catId) =>
    items.filter((i) => i.catId === catId).reduce((s, i) => s + i.qty, 0)

  const handleAdd = () => {
    if (!name.trim()) return showToast('Enter a category name')
    const cap = parseInt(capacity)
    if (!cap || cap < 1) return showToast('Enter a valid capacity')
    const result = addCategory({ name: name.trim(), capacity: cap })
    if (result.error) return showToast(result.error)
    showToast(`Category "${name.trim()}" added`)
    setName('')
    setCapacity('')
  }

  const startEdit = (cat) => {
    setEditingId(cat.id)
    setEditName(cat.name)
    setEditCapacity(String(cat.capacity))
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditName('')
    setEditCapacity('')
  }

  const handleUpdate = (id) => {
    if (!editName.trim()) return showToast('Enter a category name')
    const cap = parseInt(editCapacity)
    if (!cap || cap < 1) return showToast('Enter a valid capacity')
    const used = getCatUsed(id)
    if (cap < used) return showToast(`Capacity can't be less than current stock (${used} units in use)`)
    const result = updateCategory({ id, name: editName.trim(), capacity: cap })
    if (result.error) return showToast(result.error)
    showToast(`Category updated`)
    cancelEdit()
  }

  return (
    <div>
      {/* Add form */}
      <div className={styles.formCard}>
        <div className={styles.sectionTitle}>Add Category</div>
        <div className={styles.formRow}>
          <div className={styles.field}>
            <label>Category Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Electronics"
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            />
          </div>
          <div className={styles.field}>
            <label>Max Capacity (units)</label>
            <input
              type="number"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
              placeholder="e.g. 500"
              min={1}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            />
          </div>
        </div>
        <div className={styles.actions}>
          <button className={styles.primaryBtn} onClick={handleAdd}>Add Category</button>
        </div>
      </div>

      {/* Category cards */}
      <div className={styles.sectionTitle}>Existing Categories</div>
      {categories.length === 0 ? (
        <div className={styles.empty}>No categories yet. Add one above.</div>
      ) : (
        <div className={styles.catGrid}>
          {categories.map((cat) => {
            const used = getCatUsed(cat.id)
            const p = pct(used, cat.capacity)
            const count = items.filter((i) => i.catId === cat.id).length
            const isEditing = editingId === cat.id

            return (
              <div key={cat.id} className={`${styles.catCard} ${isEditing ? styles.editing : ''}`}>
                {isEditing ? (
                  /* Edit mode */
                  <div className={styles.editForm}>
                    <div className={styles.field}>
                      <label>Name</label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleUpdate(cat.id)}
                        autoFocus
                      />
                    </div>
                    <div className={styles.field} style={{ marginTop: 8 }}>
                      <label>Max Capacity</label>
                      <input
                        type="number"
                        value={editCapacity}
                        onChange={(e) => setEditCapacity(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleUpdate(cat.id)}
                        min={used}
                      />
                    </div>
                    <div className={styles.editActions}>
                      <button className={styles.saveBtn} onClick={() => handleUpdate(cat.id)}>Save</button>
                      <button className={styles.cancelEditBtn} onClick={cancelEdit}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  /* View mode */
                  <>
                    <div className={styles.catCardTop}>
                      <div className={styles.catName}>{cat.name}</div>
                      <button className={styles.editBtn} onClick={() => startEdit(cat)}>Edit</button>
                    </div>
                    <div className={styles.barWrap}>
                      <div className={styles.bar} style={{ width: `${p}%`, background: barColor(p) }} />
                    </div>
                    <div className={styles.catMeta} onClick={() => onFilterSelect(cat.id)}>
                      <span>{used} / {cat.capacity} units</span>
                      <span>{count} item{count !== 1 ? 's' : ''}</span>
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}