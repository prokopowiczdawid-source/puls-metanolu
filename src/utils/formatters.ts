const plIntFormatter = new Intl.NumberFormat('pl-PL', {
  maximumFractionDigits: 0,
  useGrouping: 'always',
})

const plCurrencyFormatter = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  maximumFractionDigits: 0,
  useGrouping: 'always',
})

export function formatPlNumber(value: number): string {
  return plIntFormatter.format(Math.round(value)).replace(/\u00a0/g, ' ')
}

export function formatPlDecimal(value: number, digits = 1): string {
  return value.toFixed(digits).replace('.', ',')
}

export function formatPln(value: number): string {
  return plCurrencyFormatter.format(Math.round(value)).replace(/\u00a0/g, ' ')
}

export function formatDurationPl(seconds: number): string {
  if (seconds < 60) {
    return `${seconds} s`
  }
  const hrs = Math.floor(seconds / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  if (hrs > 0) {
    return `${hrs} godz. ${mins} min`
  }
  return secs > 0 ? `${mins} min ${secs} s` : `${mins} min`
}
