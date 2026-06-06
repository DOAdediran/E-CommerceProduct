import { LucideIcon } from 'lucide-react';

interface Props {
  title: string;
  value: string;
  sub: string;
  icon: LucideIcon;
  iconClass: string;
  bgClass: string;
}

export default function StatCard({ title, value, sub, icon: Icon, iconClass, bgClass }: Props) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex items-start gap-4 hover:shadow-md transition-shadow">
      <div className={`${bgClass} p-3 rounded-xl flex-shrink-0`}>
        <Icon size={19} className={iconClass} />
      </div>
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">{title}</p>
        <p className="text-2xl font-bold text-gray-900 leading-none">{value}</p>
        <p className="text-xs text-gray-400 mt-1">{sub}</p>
      </div>
    </div>
  );
}
