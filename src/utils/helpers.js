export const pct = (value, max) =>
  max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0

export const barColor = (p) => {
  if (p >= 85) return '#185FA5'
  if (p >= 40) return '#3B6D11'
  return '#A32D2D'
}

export const qtyStatus = (qty, capacity) => {
  const p = pct(qty, capacity)
  if (p >= 85) return 'full'
  if (p < 20 || qty === 0) return 'low'
  return 'ok'
}