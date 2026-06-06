import { AlertTriangle, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { setDeleteTarget, deleteProduct } from '../../store/productsSlice';

export default function DeleteConfirmModal() {
  const dispatch = useAppDispatch();
  const { deleteTargetId, items } = useAppSelector((s) => s.products);
  const p = items.find((x) => x.id === deleteTargetId) ?? null;
  if (!deleteTargetId || !p) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2 text-red-600 font-bold text-sm">
            <AlertTriangle size={15} /> Delete Product
          </div>
          <button onClick={() => dispatch(setDeleteTarget(null))} className="p-1.5 rounded-lg hover:bg-gray-100 transition text-gray-400"><X size={14} /></button>
        </div>
        <div className="p-5">
          <p className="text-sm text-gray-600 mb-1">Are you sure you want to delete:</p>
          <p className="text-sm font-semibold text-gray-900 mb-4 leading-snug">"{p.title}"</p>
          <p className="text-xs text-gray-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2 mb-5">This action cannot be undone.</p>
          <div className="flex gap-3">
            <button onClick={() => dispatch(setDeleteTarget(null))}
              className="flex-1 py-2.5 text-sm font-medium border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition">
              Cancel
            </button>
            <button onClick={() => dispatch(deleteProduct(p.id))}
              className="flex-1 py-2.5 text-sm font-medium bg-red-600 hover:bg-red-700 text-white rounded-lg transition">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
