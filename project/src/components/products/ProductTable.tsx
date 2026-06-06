import { ChevronUp, ChevronDown, ChevronsUpDown, Eye, Pencil, Trash2, Plus, PackageSearch } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { setSort, setPage, setPageSize, openAdd, openEdit, openView, setDeleteTarget } from '../../store/productsSlice';
import { selectPage } from '../../store/selectors';
import type { SortField } from '../../types/product';
import { formatCurrency, truncate } from '../../utils/formatters';
import RatingBadge from '../shared/RatingBadge';
import Pagination from '../shared/Pagination';

const CAT_COLORS: Record<string, string> = {
  "men's clothing": 'bg-blue-50 text-blue-700',
  "women's clothing": 'bg-pink-50 text-pink-700',
  'electronics': 'bg-cyan-50 text-cyan-700',
  'jewelery': 'bg-amber-50 text-amber-700',
};

const COLS: { key: SortField; label: string }[] = [
  { key: 'title', label: 'Product' },
  { key: 'category', label: 'Category' },
  { key: 'price', label: 'Price' },
  { key: 'rating', label: 'Rating' },
];

function SortIcon({ col, cur, dir }: { col: SortField; cur: SortField; dir: 'asc' | 'desc' }) {
  if (col !== cur) return <ChevronsUpDown size={12} className="text-gray-300" />;
  return dir === 'asc' ? <ChevronUp size={12} className="text-blue-500" /> : <ChevronDown size={12} className="text-blue-500" />;
}

export default function ProductTable() {
  const dispatch = useAppDispatch();
  const { sortField, sortDirection, currentPage, pageSize } = useAppSelector((s) => s.products);
  const { products, total, totalPages } = useAppSelector(selectPage);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div>
          <h2 className="text-sm font-bold text-gray-900">Product Inventory</h2>
          <p className="text-xs text-gray-400 mt-0.5">{total} product{total !== 1 ? 's' : ''} found</p>
        </div>
        <button onClick={() => dispatch(openAdd())}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg transition shadow-sm">
          <Plus size={12} /> Add Product
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="w-10 px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">#</th>
              <th className="w-12 px-2 py-3" />
              {COLS.map((c) => (
                <th key={c.key} onClick={() => dispatch(setSort(c.key))}
                  className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide cursor-pointer hover:text-gray-800 select-none">
                  <span className="flex items-center gap-1.5">
                    {c.label}
                    <SortIcon col={c.key} cur={sortField} dir={sortDirection} />
                  </span>
                </th>
              ))}
              <th className="px-4 py-3 text-right text-xs font-semibold text-gray-400 uppercase tracking-wide">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {products.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-20 text-center">
                  <PackageSearch size={32} className="text-gray-300 mx-auto mb-3" />
                  <p className="text-sm font-medium text-gray-500">No products match your filters</p>
                  <p className="text-xs text-gray-400 mt-1">Try adjusting your search or filter criteria</p>
                </td>
              </tr>
            ) : products.map((p, idx) => (
              <tr key={p.id} className="hover:bg-blue-50/20 transition-colors group">
                <td className="px-4 py-3 text-xs text-gray-400 font-mono">{(currentPage - 1) * pageSize + idx + 1}</td>
                <td className="px-2 py-3">
                  <div className="w-10 h-10 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                    <img src={p.image} alt="" className="max-h-8 max-w-8 object-contain"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                  </div>
                </td>
                <td className="px-4 py-3 max-w-[220px]">
                  <p className="text-sm font-medium text-gray-900 leading-snug">{truncate(p.title, 60)}</p>
                  <p className="text-xs text-gray-400 mt-0.5">ID #{p.id}</p>
                </td>
                <td className="px-4 py-3">
                  <span className={`capitalize text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${CAT_COLORS[p.category] ?? 'bg-gray-100 text-gray-600'}`}>
                    {p.category}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm font-bold text-gray-900">{formatCurrency(p.price)}</span>
                </td>
                <td className="px-4 py-3">
                  <RatingBadge rate={p.rating.rate} count={p.rating.count} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => dispatch(openView(p.id))} title="View"
                      className="p-1.5 rounded-lg hover:bg-blue-100 text-blue-500 transition"><Eye size={13} /></button>
                    <button onClick={() => dispatch(openEdit(p.id))} title="Edit"
                      className="p-1.5 rounded-lg hover:bg-amber-100 text-amber-500 transition"><Pencil size={13} /></button>
                    <button onClick={() => dispatch(setDeleteTarget(p.id))} title="Delete"
                      className="p-1.5 rounded-lg hover:bg-red-100 text-red-500 transition"><Trash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {total > 0 && (
        <div className="px-5 py-4 border-t border-gray-100">
          <Pagination page={currentPage} totalPages={totalPages} total={total} pageSize={pageSize}
            onPage={(p) => dispatch(setPage(p))} onSize={(s) => dispatch(setPageSize(s))} />
        </div>
      )}
    </div>
  );
}
