import { ShoppingBag, Bell, User, Search } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { setFilters } from '../../store/productsSlice';

export default function Header() {
  const dispatch = useAppDispatch();
  const search = useAppSelector((s) => s.products.filters.search);

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center px-5 gap-4 sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-2.5 flex-shrink-0">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
          <ShoppingBag size={15} className="text-white" />
        </div>
        <span className="font-bold text-gray-900 text-base hidden sm:block">ProductHub</span>
      </div>

      <div className="flex-1 max-w-md relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={(e) => dispatch(setFilters({ search: e.target.value }))}
          placeholder="Search products, categories, descriptions…"
          className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
        />
      </div>

      <div className="flex items-center gap-1 ml-auto">
        <button className="relative p-2 rounded-lg hover:bg-gray-100 transition text-gray-500">
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>
        <div className="flex items-center gap-2 ml-1 pl-3 border-l border-gray-200">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
            <User size={14} className="text-white" />
          </div>
          <div className="hidden md:block leading-tight">
            <p className="text-sm font-semibold text-gray-900">Admin</p>
            <p className="text-xs text-gray-400">admin@producthub.com</p>
          </div>
        </div>
      </div>
    </header>
  );
}
