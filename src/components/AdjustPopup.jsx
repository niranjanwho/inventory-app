import { useState, useEffect, useRef } from 'react'
import styles from './AdjustPopup.module.css'

export default function AdjustPopup({ item, anchorRect, onAdjust, onClose }) {
  const [amount, setAmount] = useState(1)
  const popupRef = useRef(null)

  useEffect(() => {
    const handleClick = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) onClose()
    }
    setTimeout(() => document.addEventListener('click', handleClick), 0)
    return () => document.removeEventListener('click', handleClick)
  }, [onClose])

  const style = {
    top: anchorRect ? anchorRect.bottom + window.scrollY + 6 : 0,
    left: anchorRect ? Math.min(anchorRect.left, window.innerWidth - 250) : 0,
  }

  return (
    <div className={styles.popup} style={style} ref={popupRef}>
      <div className={styles.title}>Adjust: {item?.name}</div>
      <div className={styles.row}>
        <input
          type="number"
          value={amount}
          min={1}
          onChange={(e) => setAmount(Math.max(1, Number(e.target.value)))}
          className={styles.amtInput}
        />
        <button className={`${styles.btn} ${styles.add}`} onClick={() => onAdjust(item.id, amount)}>
          + Add
        </button>
        <button className={`${styles.btn} ${styles.sub}`} onClick={() => onAdjust(item.id, -amount)}>
          − Use
        </button>
        <button className={styles.btn} onClick={onClose}>✕</button>
      </div>
    </div>
  )
}