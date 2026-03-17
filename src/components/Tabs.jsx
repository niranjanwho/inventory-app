import styles from './Tabs.module.css'

const TAB_LIST = [
  { id: 'inventory', label: 'Inventory' },
  { id: 'categories', label: 'Categories' },
  { id: 'add', label: '+ Add Item' },
]

export default function Tabs({ active, onChange }) {
  return (
    <div className={styles.tabs}>
      {TAB_LIST.map((tab) => (
        <button
          key={tab.id}
          className={`${styles.tab} ${active === tab.id ? styles.active : ''}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}