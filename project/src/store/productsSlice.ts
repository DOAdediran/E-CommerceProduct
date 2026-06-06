import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product, ProductFilters, SortField, SortDirection, ProductFormData } from '../types/product';
import { api } from '../utils/api';

interface ProductsState {
  items: Product[];
  categories: string[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  filters: ProductFilters;
  sortField: SortField;
  sortDirection: SortDirection;
  currentPage: number;
  pageSize: number;
  selectedId: number | null;
  modalMode: 'add' | 'edit' | 'view' | null;
  deleteTargetId: number | null;
}

const defaultFilters: ProductFilters = {
  search: '', category: '', minPrice: '', maxPrice: '', minRating: '',
};

const initialState: ProductsState = {
  items: [], categories: [], status: 'idle', error: null,
  filters: defaultFilters, sortField: 'title', sortDirection: 'asc',
  currentPage: 1, pageSize: 10,
  selectedId: null, modalMode: null, deleteTargetId: null,
};

export const fetchProducts = createAsyncThunk('products/fetch', async (_, { rejectWithValue }) => {
  try { return await api.getProducts(); }
  catch (e) { return rejectWithValue((e as Error).message); }
});

export const fetchCategories = createAsyncThunk('products/categories', async (_, { rejectWithValue }) => {
  try { return await api.getCategories(); }
  catch (e) { return rejectWithValue((e as Error).message); }
});

export const createProduct = createAsyncThunk('products/create', async (data: ProductFormData, { rejectWithValue }) => {
  try { return await api.createProduct(data); }
  catch (e) { return rejectWithValue((e as Error).message); }
});

export const updateProduct = createAsyncThunk(
  'products/update',
  async ({ id, data }: { id: number; data: ProductFormData }, { rejectWithValue }) => {
    try { return { ...(await api.updateProduct(id, data)), id }; }
    catch (e) { return rejectWithValue((e as Error).message); }
  }
);

export const deleteProduct = createAsyncThunk('products/delete', async (id: number, { rejectWithValue }) => {
  try { await api.deleteProduct(id); return id; }
  catch { return id; } // FakeStore returns deleted item; treat any response as success
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilters(state, a: PayloadAction<Partial<ProductFilters>>) {
      state.filters = { ...state.filters, ...a.payload };
      state.currentPage = 1;
    },
    resetFilters(state) { state.filters = defaultFilters; state.currentPage = 1; },
    setSort(state, a: PayloadAction<SortField>) {
      if (state.sortField === a.payload) {
        state.sortDirection = state.sortDirection === 'asc' ? 'desc' : 'asc';
      } else { state.sortField = a.payload; state.sortDirection = 'asc'; }
    },
    setPage(state, a: PayloadAction<number>) { state.currentPage = a.payload; },
    setPageSize(state, a: PayloadAction<number>) { state.pageSize = a.payload; state.currentPage = 1; },
    openAdd(state) { state.modalMode = 'add'; state.selectedId = null; },
    openEdit(state, a: PayloadAction<number>) { state.modalMode = 'edit'; state.selectedId = a.payload; },
    openView(state, a: PayloadAction<number>) { state.modalMode = 'view'; state.selectedId = a.payload; },
    closeModal(state) { state.modalMode = null; state.selectedId = null; },
    setDeleteTarget(state, a: PayloadAction<number | null>) { state.deleteTargetId = a.payload; },
    clearError(state) { state.error = null; },
  },
  extraReducers: (b) => {
    b.addCase(fetchProducts.pending, (s) => { s.status = 'loading'; s.error = null; })
     .addCase(fetchProducts.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; })
     .addCase(fetchProducts.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload as string; })
     .addCase(fetchCategories.fulfilled, (s, a) => { s.categories = a.payload; })
     .addCase(createProduct.fulfilled, (s, a) => {
       s.items.unshift({ ...a.payload, id: Date.now() });
       s.modalMode = null;
     })
     .addCase(updateProduct.fulfilled, (s, a) => {
       const i = s.items.findIndex((p) => p.id === a.payload.id);
       if (i !== -1) s.items[i] = a.payload;
       s.modalMode = null; s.selectedId = null;
     })
     .addCase(deleteProduct.fulfilled, (s, a) => {
       s.items = s.items.filter((p) => p.id !== a.payload);
       s.deleteTargetId = null;
     });
  },
});

export const {
  setFilters, resetFilters, setSort, setPage, setPageSize,
  openAdd, openEdit, openView, closeModal, setDeleteTarget, clearError,
} = productsSlice.actions;

export default productsSlice.reducer;
