export const formatCurrency = (v: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v);

export const truncate = (s: string, n: number) => (s.length > n ? s.slice(0, n) + '…' : s);
