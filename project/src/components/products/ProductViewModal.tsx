import { X, DollarSign, Star, Tag, FileText } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { closeModal } from '../../store/productsSlice';
import RatingBadge from '../shared/RatingBadge';
import { formatCurrency } from '../../utils/formatters';

export default function ProductViewModal() {
  const dispatch = useAppDispatch();
  const { modalMode, selectedId, items } = useAppSelector((s) => s.products);
  const p = items.find((x) => x.id === selectedId) ?? null;
  if (modalMode !== 'view' || !p) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-sm font-bold text-gray-900">Product Details</h2>
          <button onClick={() => dispatch(closeModal())} className="p-1.5 rounded-lg hover:bg-gray-100 transition text-gray-500"><X size={15} /></button>
        </div>
        <div className="p-6">
          <div className="flex justify-center mb-5">
            <div className="w-36 h-36 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center p-4">
              <img src={p.image} alt={p.title} className="max-h-full max-w-full object-contain"
                onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0'; }} />
            </div>
          </div>
          <h3 className="text-base font-bold text-gray-900 text-center mb-2">{p.title}</h3>
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-2xl font-bold text-blue-600">{formatCurrency(p.price)}</span>
            <span className="capitalize text-xs font-semibold bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">{p.category}</span>
          </div>
          <div className="flex justify-center mb-5"><RatingBadge rate={p.rating.rate} count={p.rating.count} /></div>
          <div className="bg-gray-50 rounded-xl p-4 mb-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1.5"><FileText size={11} />Description</p>
            <p className="text-sm text-gray-700 leading-relaxed">{p.description}</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: DollarSign, bg: 'bg-blue-50', color: 'text-blue-600', label: 'Price', val: formatCurrency(p.price) },
              { icon: Star, bg: 'bg-amber-50', color: 'text-amber-500', label: 'Rating', val: `${p.rating.rate}/5` },
              { icon: Tag, bg: 'bg-emerald-50', color: 'text-emerald-600', label: 'Reviews', val: p.rating.count.toString() },
            ].map(({ icon: Icon, bg, color, label, val }) => (
              <div key={label} className={`${bg} rounded-lg p-3 text-center`}>
                <Icon size={14} className={`${color} mx-auto mb-1`} />
                <p className="text-xs text-gray-500">{label}</p>
                <p className="text-sm font-bold text-gray-900">{val}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
