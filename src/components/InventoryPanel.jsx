import { useState, useEffect } from 'react'
import { pct, barColor, qtyStatus } from '../utils/helpers'
import AdjustPopup from './AdjustPopup'
import styles from './InventoryPanel.module.css'

export default function InventoryPanel({ items, categories, getCategory, adjustQty, showToast, initialCatFilter = '' }) {
  const [search, setSearch] = useState('')
  const [filterCat, setFilterCat] = useState(initialCatFilter)
  const [adjState, setAdjState] = useState(null) // { itemId, anchorRect }
  useEffect(() => { setFilterCat(initialCatFilter) }, [initialCatFilter])

  const filtered = items.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = !filterCat || item.catId === Number(filterCat)
    return matchSearch && matchCat
  })

  const openAdj = (itemId, e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setAdjState({ itemId, anchorRect: rect })
  }

  const handleAdjust = (itemId, delta) => {
    const result = adjustQty(itemId, delta)
    if (result.error) {
      showToast(result.error)
    } else {
      const item = items.find((i) => i.id === itemId)
      showToast(`${delta > 0 ? '+' : ''}${delta} units for "${item.name}"`)
      setAdjState(null)
    }
  }

  return (
    <div className={styles.panel}>
      {/* Filters */}
      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className={styles.tableWrap}>
        <div className={styles.tableHeader}>
          <span>Item</span>
          <span>Category</span>
          <span>Quantity</span>
          <span>Capacity %</span>
          <span>Actions</span>
        </div>

        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>📦</div>
            <p>No items found</p>
          </div>
        ) : (
          filtered.map((item) => {
            const cat = getCategory(item.catId)
            const p = cat ? pct(item.qty, cat.capacity) : 0
            const status = cat ? qtyStatus(item.qty, cat.capacity) : 'low'

            return (
              <div key={item.id} className={styles.row}>
                <div className={styles.itemName}>{item.name}</div>

                <div className={styles.catName}>{cat ? cat.name : '—'}</div>

                <div>
                  <span className={`${styles.qty} ${styles[status]}`}>{item.qty}</span>
                  <span className={styles.max}> / {cat ? cat.capacity : '?'}</span>
                </div>

                <div className={styles.barCell}>
                  <div className={styles.barTrack}>
                    <div
                      className={styles.bar}
                      style={{ width: `${p}%`, background: barColor(p) }}
                    />
                  </div>
                  <span className={styles.pct}>{p}%</span>
                </div>

                <div className={styles.actions}>
                  <button
                    className={`${styles.adjBtn} ${styles.addBtn}`}
                    title="Add stock"
                    onClick={(e) => openAdj(item.id, e)}
                  >
                    ±
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>

      {adjState && (
        <AdjustPopup
          item={items.find((i) => i.id === adjState.itemId)}
          anchorRect={adjState.anchorRect}
          onAdjust={handleAdjust}
          onClose={() => setAdjState(null)}
        />
      )}
    </div>
  )
}