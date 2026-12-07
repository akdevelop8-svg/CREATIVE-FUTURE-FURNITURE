import React, { useMemo, useState } from 'react';
import { BarChart3, Edit3, FolderKanban, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { CategoryId, Product } from '../types/furniture';
import { formatETB } from '../utils/formatters';

interface AdminFormState {
  id?: string;
  nameEn: string;
  nameAm: string;
  priceETB: string;
  dimensions: string;
  category: CategoryId;
  materialEn: string;
}

export const AdminPreviewPage: React.FC = () => {
  const {
    lang,
    t,
    products,
    categories,
    addDemoProduct,
    updateDemoProduct,
    deleteDemoProduct,
    resetDemoCatalog,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'categories'>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState<AdminFormState>({
    nameEn: '',
    nameAm: '',
    priceETB: '',
    dimensions: '180 × 90 × 75 cm',
    category: 'living-room',
    materialEn: 'Solid Walnut & Tailored Upholstery',
  });
  const [formError, setFormError] = useState('');

  const avgPriceETB = useMemo(() => {
    if (products.length === 0) return 0;
    const sum = products.reduce((acc, item) => acc + item.priceETB, 0);
    return Math.round(sum / products.length);
  }, [products]);

  const openAddForm = () => {
    setEditingProduct(null);
    setForm({
      nameEn: '',
      nameAm: '',
      priceETB: '',
      dimensions: '180 × 90 × 75 cm',
      category: 'living-room',
      materialEn: 'Solid Walnut & Tailored Upholstery',
    });
    setFormError('');
    setShowForm(true);
  };

  const openEditForm = (product: Product) => {
    setEditingProduct(product);
    setForm({
      id: product.id,
      nameEn: product.name.en,
      nameAm: product.name.am,
      priceETB: String(product.priceETB),
      dimensions: product.dimensions,
      category: product.category,
      materialEn: product.material.en,
    });
    setFormError('');
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(form.priceETB);
    if (!form.nameEn.trim() || !form.nameAm.trim() || !form.dimensions.trim()) {
      setFormError(t.validation.required);
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setFormError(t.validation.positiveNumber);
      return;
    }

    if (editingProduct) {
      updateDemoProduct({
        ...editingProduct,
        name: { en: form.nameEn.trim(), am: form.nameAm.trim() },
        priceETB: numericPrice,
        dimensions: form.dimensions.trim(),
        category: form.category,
        material: { ...editingProduct.material, en: form.materialEn.trim() },
      });
    } else {
      const slug = `${form.nameEn
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;
      const matchingCategory = categories.find((c) => c.id === form.category);
      const newProduct: Product = {
        id: `demo-${Date.now()}`,
        slug,
        category: form.category,
        name: { en: form.nameEn.trim(), am: form.nameAm.trim() },
        description: {
          en: 'Demonstration furniture piece added via Admin Preview.',
          am: 'በአስተዳዳሪ ማሳያ ገጽ የታከለ የናሙና ዕቃ።',
        },
        material: {
          en: form.materialEn.trim() || 'Solid Timber',
          am: 'ጠንካራ እንጨት',
        },
        dimensions: form.dimensions.trim(),
        priceETB: numericPrice,
        featured: false,
        popularityScore: 80,
        createdAtOrder: products.length + 10,
        visualKey: matchingCategory?.visualKey || 'photo-crimson-armchair',
        photoUrl: matchingCategory?.photoUrl || '/images/crimson-armchair.jpg',
        colors: [
          { id: 'navy', name: { en: 'Deep Navy', am: 'ጥልቅ ሰማያዊ' }, hex: '#0B2D52' },
          { id: 'cream', name: { en: 'Warm Cream', am: 'ክሬም' }, hex: '#EFE9DD' },
        ],
        inStock: true,
      };
      addDemoProduct(newProduct);
    }

    setShowForm(false);
    setEditingProduct(null);
  };

  return (
    <div className="bg-[#F6F2EA] min-h-[80vh]">
      <section className="bg-[#0B2D52] text-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C43D36] bg-white inline-block px-2.5 py-1">
              {t.admin.badge}
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-white">
              {t.admin.title}
            </h1>
            <p className="mt-2 text-sm text-[#F6F2EA]/80 max-w-2xl">
              {t.admin.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={resetDemoCatalog}
            className="inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white hover:text-[#0B2D52] transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.admin.resetCatalog}</span>
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white border border-[#C5C8CC]/60 p-5">
            <p className="text-xs text-[#20242B]/75">{t.admin.statProducts}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-[#0B2D52] tabular-nums">
              {products.length}
            </p>
          </div>
          <div className="bg-white border border-[#C5C8CC]/60 p-5">
            <p className="text-xs text-[#20242B]/75">{t.admin.statCategories}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-[#0B2D52] tabular-nums">
              {categories.length}
            </p>
          </div>
          <div className="bg-white border border-[#C5C8CC]/60 p-5">
            <p className="text-xs text-[#20242B]/75">{t.admin.statAvgPrice}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-[#0B2D52] tabular-nums">
              {formatETB(avgPriceETB, lang)}
            </p>
          </div>
          <div className="bg-white border border-[#C5C8CC]/60 p-5">
            <p className="text-xs text-[#20242B]/75">{t.admin.statDemoOrders}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-[#C43D36] tabular-nums">
              {t.admin.demoOrdersValue}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C5C8CC]/60 pb-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'overview'
                  ? 'bg-[#0B2D52] text-white'
                  : 'bg-white border border-[#C5C8CC]/60 text-[#20242B]'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              <span>{t.admin.tabOverview}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('products')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'products'
                  ? 'bg-[#0B2D52] text-white'
                  : 'bg-white border border-[#C5C8CC]/60 text-[#20242B]'
              }`}
            >
              <span>{t.admin.tabProducts}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('categories')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold transition-colors ${
                activeTab === 'categories'
                  ? 'bg-[#0B2D52] text-white'
                  : 'bg-white border border-[#C5C8CC]/60 text-[#20242B]'
              }`}
            >
              <FolderKanban className="h-3.5 w-3.5" />
              <span>{t.admin.tabCategories}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={openAddForm}
            className="inline-flex items-center gap-2 bg-[#C43D36] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#A8312B] transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>{t.admin.addProductBtn}</span>
          </button>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <form
            onSubmit={handleSave}
            className="bg-white border border-[#0B2D52] p-6 sm:p-8 space-y-4"
          >
            <h2 className="font-display text-2xl font-semibold text-[#0B2D52]">
              {editingProduct ? t.admin.formEditTitle : t.admin.formAddTitle}
            </h2>
            {formError && <p className="text-xs font-medium text-[#C43D36]">{formError}</p>}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label htmlFor="adm-name-en" className="block text-xs font-semibold mb-1">
                  {t.admin.fieldNameEn}
                </label>
                <input
                  id="adm-name-en"
                  type="text"
                  value={form.nameEn}
                  onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
                  className="w-full border border-[#C5C8CC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="adm-name-am" className="block text-xs font-semibold mb-1">
                  {t.admin.fieldNameAm}
                </label>
                <input
                  id="adm-name-am"
                  type="text"
                  value={form.nameAm}
                  onChange={(e) => setForm({ ...form, nameAm: e.target.value })}
                  className="w-full border border-[#C5C8CC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="adm-price" className="block text-xs font-semibold mb-1">
                  {t.admin.fieldPrice}
                </label>
                <input
                  id="adm-price"
                  type="number"
                  value={form.priceETB}
                  onChange={(e) => setForm({ ...form, priceETB: e.target.value })}
                  className="w-full border border-[#C5C8CC] px-3 py-2 text-sm tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="adm-cat" className="block text-xs font-semibold mb-1">
                  {t.admin.fieldCategory}
                </label>
                <select
                  id="adm-cat"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value as CategoryId })}
                  className="w-full border border-[#C5C8CC] bg-white px-3 py-2 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name[lang]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="adm-dim" className="block text-xs font-semibold mb-1">
                  {t.admin.fieldDimensions}
                </label>
                <input
                  id="adm-dim"
                  type="text"
                  value={form.dimensions}
                  onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                  className="w-full border border-[#C5C8CC] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="adm-mat" className="block text-xs font-semibold mb-1">
                  {t.admin.fieldMaterialEn}
                </label>
                <input
                  id="adm-mat"
                  type="text"
                  value={form.materialEn}
                  onChange={(e) => setForm({ ...form, materialEn: e.target.value })}
                  className="w-full border border-[#C5C8CC] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="bg-[#0B2D52] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#C43D36]"
              >
                {t.admin.saveBtn}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="border border-[#C5C8CC] px-5 py-2.5 text-xs font-semibold text-[#20242B]"
              >
                {t.admin.cancelBtn}
              </button>
            </div>
          </form>
        )}

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="bg-white border border-[#C5C8CC]/60 p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-2xl font-semibold text-[#0B2D52]">
              {t.admin.tabOverview}
            </h2>
            <div className="space-y-4">
              {categories.map((cat) => {
                const count = products.filter((p) => p.category === cat.id).length;
                const pct = products.length > 0 ? Math.round((count / products.length) * 100) : 0;
                return (
                  <div key={cat.id} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-[#0B2D52]">{cat.name[lang]}</span>
                      <span className="tabular-nums text-[#20242B]/70">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 bg-[#F6F2EA] overflow-hidden">
                      <div
                        className="h-full bg-[#0B2D52]"
                        style={{ width: `${Math.max(4, pct)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Products Table Tab */}
        {activeTab === 'products' && (
          <div className="bg-white border border-[#C5C8CC]/60 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[#F6F2EA] border-b border-[#C5C8CC]/60 text-xs uppercase tracking-wider text-[#0B2D52]">
                <tr>
                  <th className="px-5 py-3.5">{t.admin.fieldNameEn}</th>
                  <th className="px-5 py-3.5">{t.admin.fieldCategory}</th>
                  <th className="px-5 py-3.5">{t.admin.fieldDimensions}</th>
                  <th className="px-5 py-3.5">{t.admin.fieldPrice}</th>
                  <th className="px-5 py-3.5 text-right">{t.admin.actionsCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C5C8CC]/40">
                {products.map((product) => {
                  const cat = categories.find((c) => c.id === product.category);
                  return (
                    <tr key={product.id} className="hover:bg-[#F6F2EA]/50">
                      <td className="px-5 py-3.5 font-medium text-[#0B2D52]">
                        {product.name[lang]}
                      </td>
                      <td className="px-5 py-3.5 text-[#20242B]/75">
                        {cat ? cat.name[lang] : product.category}
                      </td>
                      <td className="px-5 py-3.5 text-xs text-[#20242B]/75 tabular-nums">
                        {product.dimensions}
                      </td>
                      <td className="px-5 py-3.5 font-semibold tabular-nums">
                        {formatETB(product.priceETB, lang)}
                      </td>
                      <td className="px-5 py-3.5 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditForm(product)}
                          aria-label={`${t.admin.editProductBtn} ${product.name[lang]}`}
                          className="inline-flex items-center gap-1 border border-[#C5C8CC] px-2.5 py-1 text-xs font-medium text-[#0B2D52] hover:border-[#0B2D52]"
                        >
                          <Edit3 className="h-3 w-3" />
                          <span>{t.admin.editProductBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteDemoProduct(product.id)}
                          aria-label={`${t.admin.deleteProductBtn} ${product.name[lang]}`}
                          className="inline-flex items-center gap-1 border border-[#C43D36]/40 px-2.5 py-1 text-xs font-medium text-[#C43D36] hover:bg-[#C43D36] hover:text-white"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>{t.admin.deleteProductBtn}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Categories Tab */}
        {activeTab === 'categories' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat.id).length;
              return (
                <div
                  key={cat.id}
                  className="bg-white border border-[#C5C8CC]/60 p-6 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#0B2D52]">
                      {cat.name[lang]}
                    </h3>
                    <p className="mt-1 text-xs text-[#20242B]/75">{cat.subtitle[lang]}</p>
                  </div>
                  <div className="pt-3 border-t border-[#C5C8CC]/40 flex justify-between text-xs font-semibold text-[#0B2D52]">
                    <span>ID: {cat.id}</span>
                    <span className="tabular-nums">
                      {lang === 'en' && count === 1
                        ? '1 piece'
                        : t.categories.piecesAvailable.replace('{count}', String(count))}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
