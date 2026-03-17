import { useState } from 'react'
import { useInventory } from './hooks/useInventory'
import { useToast } from './hooks/useToast'
import SummaryCards from './components/SummaryCards'
import Tabs from './components/Tabs'
import InventoryPanel from './components/InventoryPanel'
import CategoriesPanel from './components/CategoriesPanel'
import AddItemPanel from './components/AddItemPanel'
import Toast from './components/Toast'
import styles from './App.module.css'

export default function App() {
  const [activeTab, setActiveTab] = useState('inventory')
  const [inventoryCatFilter, setInventoryCatFilter] = useState('')
  const { categories, items, getCategory, addCategory, updateCategory, addItem, adjustQty, summary } = useInventory()
  const { toast, showToast } = useToast()

  const handleTabChange = (tab) => setActiveTab(tab)

  const handleFilterSelect = (catId) => {
    setInventoryCatFilter(String(catId))
    setActiveTab('inventory')
  }

  return (
    <div className={styles.layout}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Inventory Manager</h1>
            <p className={styles.subtitle}>Track stock levels across categories</p>
          </div>
        </div>

        {/* Summary */}
        <SummaryCards summary={summary} />

        {/* Tabs */}
        <Tabs active={activeTab} onChange={handleTabChange} />

        {/* Panels */}
        {activeTab === 'inventory' && (
          <InventoryPanel
            items={items}
            categories={categories}
            getCategory={getCategory}
            adjustQty={adjustQty}
            showToast={showToast}
            initialCatFilter={inventoryCatFilter}
          />
        )}

        {activeTab === 'categories' && (
          <CategoriesPanel
            categories={categories}
            items={items}
            addCategory={addCategory}
            updateCategory={updateCategory}
            showToast={showToast}
            onFilterSelect={handleFilterSelect}
          />
        )}

        {activeTab === 'add' && (
          <AddItemPanel
            categories={categories}
            addItem={addItem}
            showToast={showToast}
            onCancel={() => setActiveTab('inventory')}
          />
        )}
      </div>

      <Toast message={toast.message} visible={toast.visible} />
    </div>
  )
}