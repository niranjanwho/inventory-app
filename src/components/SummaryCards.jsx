import styles from './SummaryCards.module.css'

export default function SummaryCards({ summary }) {
  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <div className={styles.label}>Total Items</div>
        <div className={styles.value}>{summary.totalItems}</div>
      </div>
      <div className={styles.card}>
        <div className={styles.label}>Categories</div>
        <div className={styles.value}>{summary.totalCategories}</div>
      </div>
      <div className={styles.card}>
        <div className={styles.label}>Low Stock Items</div>
        <div className={`${styles.value} ${styles.warn}`}>{summary.lowStock}</div>
      </div>
    </div>
  )
}