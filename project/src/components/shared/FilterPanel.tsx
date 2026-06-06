import { SlidersHorizontal, ChevronDown, ChevronUp, X } from 'lucide-react';
import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { setFilters, resetFilters } from '../../store/productsSlice';

export default function FilterPanel() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((s) => s.products.filters);
  const categories = useAppSelector((s) => s.products.categories);
  const [open, setOpen] = useState(false);
  const active = !!(filters.category || filters.minPrice !== '' || filters.maxPrice !== '' || filters.minRating !== '');

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <button onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition text-left">
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
          <SlidersHorizontal size={14} />
          Filters
          {active && <span className="w-4 h-4 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center font-bold">!</span>}
        </div>
        {open ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
      </button>

      {open && (
        <div className="border-t border-gray-100 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Category</label>
            <select value={filters.category} onChange={(e) => dispatch(setFilters({ category: e.target.value }))}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white capitalize focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">All categories</option>
              {categories.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Min Price ($)</label>
            <input type="number" min={0} value={filters.minPrice} placeholder="0.00"
              onChange={(e) => dispatch(setFilters({ minPrice: e.target.value === '' ? '' : Number(e.target.value) }))}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Max Price ($)</label>
            <input type="number" min={0} value={filters.maxPrice} placeholder="1000.00"
              onChange={(e) => dispatch(setFilters({ maxPrice: e.target.value === '' ? '' : Number(e.target.value) }))}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Min Rating</label>
            <select value={filters.minRating} onChange={(e) => dispatch(setFilters({ minRating: e.target.value === '' ? '' : Number(e.target.value) }))}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Any rating</option>
              {[1,2,3,4].map((r) => <option key={r} value={r}>{r}+ stars</option>)}
            </select>
          </div>
          {active && (
            <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
              <button onClick={() => dispatch(resetFilters())}
                className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-semibold transition">
                <X size={11} /> Clear all filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
