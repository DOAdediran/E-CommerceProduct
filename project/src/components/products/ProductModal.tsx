import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { closeModal, createProduct, updateProduct } from '../../store/productsSlice';
import type { ProductFormData } from '../../types/product';

const EMPTY: ProductFormData = { title: '', price: '', description: '', category: '', image: '' };

export default function ProductModal() {
  const dispatch = useAppDispatch();
  const { modalMode, selectedId, items, categories } = useAppSelector((s) => s.products);
  const selected = items.find((p) => p.id === selectedId) ?? null;
  const [form, setForm] = useState<ProductFormData>(EMPTY);
  const [errs, setErrs] = useState<Partial<ProductFormData>>({});

  useEffect(() => {
    if (modalMode === 'edit' && selected) {
      setForm({ title: selected.title, price: selected.price.toString(), description: selected.description, category: selected.category, image: selected.image });
    } else {
      setForm(EMPTY);
    }
    setErrs({});
  }, [modalMode, selectedId]);

  if (!modalMode || modalMode === 'view') return null;

  const validate = () => {
    const e: Partial<ProductFormData> = {};
    if (!form.title.trim()) e.title = 'Required';
    if (!form.price || isNaN(+form.price) || +form.price <= 0) e.price = 'Enter a valid price';
    if (!form.category.trim()) e.category = 'Required';
    setErrs(e);
    return !Object.keys(e).length;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (modalMode === 'edit' && selectedId != null) dispatch(updateProduct({ id: selectedId, data: form }));
    else dispatch(createProduct(form));
  };

  const f = (key: keyof ProductFormData, label: string, opts?: { type?: string; placeholder?: string; rows?: number }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">{label}</label>
      {opts?.rows
        ? <textarea value={form[key]} rows={opts.rows} placeholder={opts.placeholder}
            onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
            className={`w-full text-sm border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${errs[key] ? 'border-red-400' : 'border-gray-200'}`} />
        : <input type={opts?.type ?? 'text'} value={form[key]} placeholder={opts?.placeholder}
            onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
            className={`w-full text-sm border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${errs[key] ? 'border-red-400' : 'border-gray-200'}`} />
      }
      {errs[key] && <p className="text-xs text-red-500 mt-1">{errs[key]}</p>}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-sm font-bold text-gray-900">{modalMode === 'add' ? 'Add New Product' : 'Edit Product'}</h2>
          <button onClick={() => dispatch(closeModal())} className="p-1.5 rounded-lg hover:bg-gray-100 transition text-gray-500"><X size={15} /></button>
        </div>
        <form onSubmit={submit} className="p-6 space-y-4">
          {f('title', 'Title', { placeholder: 'e.g. Wireless Headphones' })}
          <div className="grid grid-cols-2 gap-4">
            {f('price', 'Price ($)', { type: 'number', placeholder: '29.99' })}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Category</label>
              <select value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className={`w-full text-sm border rounded-lg px-3 py-2 bg-white capitalize focus:outline-none focus:ring-2 focus:ring-blue-500 ${errs.category ? 'border-red-400' : 'border-gray-200'}`}>
                <option value="">Select…</option>
                {categories.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
                <option value="other">Other</option>
              </select>
              {errs.category && <p className="text-xs text-red-500 mt-1">{errs.category}</p>}
            </div>
          </div>
          {f('description', 'Description', { rows: 3, placeholder: 'Product description…' })}
          {f('image', 'Image URL', { placeholder: 'https://…' })}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => dispatch(closeModal())}
              className="flex-1 py-2.5 text-sm font-medium border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition">
              Cancel
            </button>
            <button type="submit"
              className="flex-1 py-2.5 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
              {modalMode === 'add' ? 'Create Product' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
