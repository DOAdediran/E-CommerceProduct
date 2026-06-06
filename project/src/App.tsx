import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './hooks/useAppStore';
import { fetchProducts, fetchCategories, clearError } from './store/productsSlice';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import StatsGrid from './components/dashboard/StatsGrid';
import FilterPanel from './components/shared/FilterPanel';
import ProductTable from './components/products/ProductTable';
import ProductModal from './components/products/ProductModal';
import ProductViewModal from './components/products/ProductViewModal';
import DeleteConfirmModal from './components/products/DeleteConfirmModal';
import Spinner from './components/shared/Spinner';
import ErrorBanner from './components/shared/ErrorBanner';

export default function App() {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Header />

        <main className="flex-1 p-5 lg:p-6 space-y-5 w-full max-w-screen-2xl mx-auto">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Product Dashboard</h1>
            <p className="text-sm text-gray-500 mt-0.5">Manage your catalog — search, filter, and perform full CRUD operations.</p>
          </div>

          {status !== 'loading' && <StatsGrid />}

          {error && (
            <ErrorBanner message={error} onRetry={() => { dispatch(clearError()); dispatch(fetchProducts()); }} />
          )}

          {status === 'loading' && <Spinner />}

          {status !== 'loading' && (
            <>
              <FilterPanel />
              <ProductTable />
            </>
          )}
        </main>

        <footer className="px-6 py-3 border-t border-gray-200 bg-white flex items-center justify-between text-xs text-gray-400">
          <span>ProductHub Admin</span>
          <span>Powered by ProductHub</span>
        </footer>
      </div>

      <ProductModal />
      <ProductViewModal />
      <DeleteConfirmModal />
    </div>
  );
}
