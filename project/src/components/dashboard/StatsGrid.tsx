import { Package, DollarSign, Star, Tag } from 'lucide-react';
import { useAppSelector } from '../../hooks/useAppStore';
import { selectStats } from '../../store/selectors';
import StatCard from './StatCard';
import { formatCurrency } from '../../utils/formatters';

export default function StatsGrid() {
  const s = useAppSelector(selectStats);
  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
      <StatCard title="Total Products" value={s.total.toString()} sub="From ProductHub" icon={Package} iconClass="text-blue-600" bgClass="bg-blue-50" />
      <StatCard title="Catalog Value" value={formatCurrency(s.revenue)} sub="Sum of all prices" icon={DollarSign} iconClass="text-emerald-600" bgClass="bg-emerald-50" />
      <StatCard title="Avg. Rating" value={s.avgRating.toFixed(2)} sub="Out of 5.0" icon={Star} iconClass="text-amber-500" bgClass="bg-amber-50" />
      <StatCard title="Categories" value={s.categories.toString()} sub="Unique groups" icon={Tag} iconClass="text-violet-600" bgClass="bg-violet-50" />
    </div>
  );
}
