import { useState, useCallback } from 'react'

const INITIAL_CATEGORIES = [
  { id: 1, name: 'Electronics', capacity: 300 },
  { id: 2, name: 'Office Supplies', capacity: 500 },
  { id: 3, name: 'Food & Beverage', capacity: 200 },
]

const INITIAL_ITEMS = [
  { id: 1, name: 'USB-C Cables', catId: 1, qty: 45 },
  { id: 2, name: 'Wireless Mouse', catId: 1, qty: 12 },
  { id: 3, name: 'A4 Paper Reams', catId: 2, qty: 180 },
  { id: 4, name: 'Ballpoint Pens', catId: 2, qty: 8 },
  { id: 5, name: 'Mineral Water', catId: 3, qty: 0 },
  { id: 6, name: 'Coffee Beans', catId: 3, qty: 60 },
]

export function useInventory() {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES)
  const [items, setItems] = useState(INITIAL_ITEMS)
  const [nextCatId, setNextCatId] = useState(4)
  const [nextItemId, setNextItemId] = useState(7)

  const getCategory = useCallback(
    (id) => categories.find((c) => c.id === id),
    [categories]
  )

  const getCatUsed = useCallback(
    (catId) => items.filter((i) => i.catId === catId).reduce((s, i) => s + i.qty, 0),
    [items]
  )

  const addCategory = useCallback(
    ({ name, capacity }) => {
      if (categories.find((c) => c.name.toLowerCase() === name.toLowerCase())) {
        return { error: 'Category already exists' }
      }
      setCategories((prev) => [...prev, { id: nextCatId, name, capacity }])
      setNextCatId((n) => n + 1)
      return { success: true }
    },
    [categories, nextCatId]
  )

  const updateCategory = useCallback(({ id, name, capacity }) => {
    if (categories.find((c) => c.name.toLowerCase() === name.toLowerCase() && c.id !== id)) {
      return { error: 'Category name already exists' }
    }
    setCategories((prev) => prev.map((c) => c.id === id ? { ...c, name, capacity } : c))
    return { success: true }
  }, [categories])

  const addItem = useCallback(
    ({ name, catId, qty }) => {
      const cat = getCategory(catId)
      if (!cat) return { error: 'Invalid category' }
      const used = getCatUsed(catId)
      if (used + qty > cat.capacity) {
        return { error: `Exceeds capacity — only ${cat.capacity - used} units available` }
      }
      setItems((prev) => [...prev, { id: nextItemId, name, catId, qty }])
      setNextItemId((n) => n + 1)
      return { success: true }
    },
    [getCategory, getCatUsed, nextItemId]
  )

  const adjustQty = useCallback(
    (itemId, delta) => {
      const item = items.find((i) => i.id === itemId)
      if (!item) return { error: 'Item not found' }
      const newQty = item.qty + delta
      if (newQty < 0) return { error: 'Cannot reduce below 0' }
      const cat = getCategory(item.catId)
      if (cat && newQty > cat.capacity) {
        return { error: `Exceeds category capacity of ${cat.capacity}` }
      }
      setItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, qty: newQty } : i)))
      return { success: true }
    },
    [items, getCategory]
  )

  const summary = {
    totalItems: items.length,
    totalCategories: categories.length,
    lowStock: items.filter((i) => {
      const c = getCategory(i.catId)
      return !c || i.qty === 0 || Math.round((i.qty / c.capacity) * 100) < 20
    }).length,
  }


  return { categories, items, getCategory, getCatUsed, addCategory, updateCategory, addItem, adjustQty, summary }
}