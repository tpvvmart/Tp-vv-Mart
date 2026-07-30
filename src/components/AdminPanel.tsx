import React, { useState } from 'react';
import { ShieldCheck, Plus, Edit2, Trash2, Tag, Package, DollarSign, Users, CheckCircle, RefreshCw, Layers, Eye } from 'lucide-react';
import { Product, CategoryId, Order, Language, WeightOption, ProductWeightPrice } from '../types';
import { CATEGORIES } from '../data/mockData';

interface AdminPanelProps {
  products: Product[];
  orders: Order[];
  lang: Language;
  onAddProduct: (newP: Product) => void;
  onUpdateProduct: (updatedP: Product) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateOrderStatus: (orderId: string, newStatus: any) => void;
  onCloseAdmin: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  products,
  orders,
  lang,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onCloseAdmin,
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'stock' | 'offers' | 'orders'>('dashboard');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Form states for Product create / edit
  const [nameTa, setNameTa] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [descriptionTa, setDescriptionTa] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [category, setCategory] = useState<CategoryId>('rice');
  const [imageUrl, setImageUrl] = useState('');
  const [price250g, setPrice250g] = useState('0');
  const [price500g, setPrice500g] = useState('0');
  const [price1kg, setPrice1kg] = useState('200');
  const [price5kg, setPrice5kg] = useState('1000');
  const [discountPercent, setDiscountPercent] = useState('0');
  const [stockQty, setStockQty] = useState('50');
  const [isTodayOffer, setIsTodayOffer] = useState(false);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [isNewArrival, setIsNewArrival] = useState(false);

  const startCreateProduct = () => {
    setEditingProduct(null);
    setNameTa('');
    setNameEn('');
    setDescriptionTa('');
    setDescriptionEn('');
    setCategory('rice');
    setImageUrl('https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80');
    setPrice250g('70');
    setPrice500g('135');
    setPrice1kg('260');
    setPrice5kg('1250');
    setDiscountPercent('10');
    setStockQty('50');
    setIsTodayOffer(false);
    setIsBestSeller(false);
    setIsNewArrival(false);
    setIsCreating(true);
  };

  const startEditProduct = (p: Product) => {
    setEditingProduct(p);
    setNameTa(p.nameTa);
    setNameEn(p.nameEn);
    setDescriptionTa(p.descriptionTa);
    setDescriptionEn(p.descriptionEn);
    setCategory(p.category);
    setImageUrl(p.images[0] || '');

    const p250 = p.weightPrices.find((w) => w.weight === '250g')?.price || 0;
    const p500 = p.weightPrices.find((w) => w.weight === '500g')?.price || 0;
    const p1k = p.weightPrices.find((w) => w.weight === '1kg')?.price || 0;
    const p5k = p.weightPrices.find((w) => w.weight === '5kg')?.price || 0;

    setPrice250g(p250.toString());
    setPrice500g(p500.toString());
    setPrice1kg(p1k.toString());
    setPrice5kg(p5k.toString());
    setDiscountPercent((p.discountPercent || 0).toString());
    setStockQty((p.stockQty || 50).toString());
    setIsTodayOffer(!!p.isTodayOffer);
    setIsBestSeller(!!p.isBestSeller);
    setIsNewArrival(!!p.isNewArrival);
    setIsCreating(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();

    const weightPricesArr: ProductWeightPrice[] = [];
    if (Number(price250g) > 0) weightPricesArr.push({ weight: '250g', price: Number(price250g) });
    if (Number(price500g) > 0) weightPricesArr.push({ weight: '500g', price: Number(price500g) });
    if (Number(price1kg) > 0) weightPricesArr.push({ weight: '1kg', price: Number(price1kg) });
    if (Number(price5kg) > 0) weightPricesArr.push({ weight: '5kg', price: Number(price5kg) });

    if (weightPricesArr.length === 0) {
      weightPricesArr.push({ weight: '1kg', price: 250 });
    }

    const newProd: Product = {
      id: editingProduct ? editingProduct.id : `p-${Date.now()}`,
      nameTa: nameTa || 'புதிய பொருள்',
      nameEn: nameEn || 'New Grocery Product',
      descriptionTa: descriptionTa || 'உயர்தரமான பொருள்.',
      descriptionEn: descriptionEn || 'High quality grocery item.',
      category,
      images: [imageUrl || 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80'],
      weightPrices: weightPricesArr,
      inStock: Number(stockQty) > 0,
      stockQty: Number(stockQty),
      discountPercent: Number(discountPercent),
      isTodayOffer,
      isBestSeller,
      isNewArrival,
      rating: editingProduct?.rating || 4.8,
    };

    if (editingProduct) {
      onUpdateProduct(newProd);
    } else {
      onAddProduct(newProd);
    }

    setIsCreating(false);
    setEditingProduct(null);
  };

  const totalRevenue = orders.reduce((sum, o) => sum + o.grandTotal, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Admin Top Banner */}
      <div className="bg-[#1B5E20] text-white rounded-3xl p-6 shadow-xl mb-6 flex flex-wrap items-center justify-between gap-4 border border-green-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-amber-500 text-black rounded-2xl flex items-center justify-center font-black text-xl shadow-md">
            TP
          </div>
          <div>
            <h2 className="text-2xl font-black">
              {lang === 'ta' ? 'TP VV MART - நிர்வாகி கட்டுப்பாட்டகம்' : 'TP VV MART - Admin Panel'}
            </h2>
            <p className="text-xs text-green-200 mt-0.5">
              Jaffna & Islands Grocery Store Dashboard • Phone: +94 77 431 6842
            </p>
          </div>
        </div>

        <button
          onClick={onCloseAdmin}
          className="bg-white/10 hover:bg-white/20 text-white font-bold px-4 py-2 rounded-xl text-xs border border-white/20 transition-all"
        >
          {lang === 'ta' ? 'கடடைக்கு திரும்பு' : 'Exit to Store'}
        </button>
      </div>

      {/* Tabs Row */}
      <div className="flex gap-2 border-b border-gray-200 overflow-x-auto pb-2 mb-6 scrollbar-none">
        {[
          { id: 'dashboard', labelTa: 'டாஷ்போர்டு', labelEn: 'Dashboard', icon: <Layers className="w-4 h-4" /> },
          { id: 'products', labelTa: 'பொருட்கள் (Products)', labelEn: 'Products', icon: <Package className="w-4 h-4" /> },
          { id: 'stock', labelTa: 'கையிருப்பு & விலை', labelEn: 'Stock & Price', icon: <RefreshCw className="w-4 h-4" /> },
          { id: 'offers', labelTa: 'ஆஃபர்கள்', labelEn: 'Offers', icon: <Tag className="w-4 h-4" /> },
          { id: 'orders', labelTa: 'ஆர்டர்கள்', labelEn: 'Orders', icon: <CheckCircle className="w-4 h-4" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all shrink-0 ${
              activeTab === tab.id
                ? 'bg-[#1B5E20] text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {tab.icon}
            <span>{lang === 'ta' ? tab.labelTa : tab.labelEn}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-[#FF6F00] flex items-center justify-center font-bold">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Total Sales</p>
                <h4 className="text-2xl font-black text-gray-900">Rs. {totalRevenue.toLocaleString()}</h4>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-green-100 text-[#1B5E20] flex items-center justify-center font-bold">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Total Orders</p>
                <h4 className="text-2xl font-black text-gray-900">{orders.length}</h4>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Catalog Products</p>
                <h4 className="text-2xl font-black text-gray-900">{products.length}</h4>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-gray-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Delivery Regions</p>
                <h4 className="text-2xl font-black text-gray-900">7 Areas</h4>
              </div>
            </div>
          </div>

          {/* Quick Orders Summary */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm">
            <h3 className="text-base font-black text-[#1B5E20] mb-4">
              {lang === 'ta' ? 'சமீபத்திய ஆர்டர்கள்' : 'Recent Orders Overview'}
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-gray-50 text-gray-500 uppercase font-black">
                  <tr>
                    <th className="p-3">Order ID</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Area</th>
                    <th className="p-3">Total</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {orders.map((o) => (
                    <tr key={o.id} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-[#1B5E20]">{o.id}</td>
                      <td className="p-3">{o.customer.name}</td>
                      <td className="p-3">{o.customer.area}</td>
                      <td className="p-3 font-bold text-[#FF6F00]">Rs. {o.grandTotal}</td>
                      <td className="p-3">
                        <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-bold">
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PRODUCTS CRUD */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-black text-[#1B5E20]">
              {lang === 'ta' ? 'பொருட்கள் மேலாண்மை' : 'Product Inventory Management'}
            </h3>
            <button
              onClick={startCreateProduct}
              className="bg-[#1B5E20] hover:bg-green-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-md transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>{lang === 'ta' ? 'புதிய பொருள் சேர்க்க' : 'Add New Product'}</span>
            </button>
          </div>

          {/* Create / Edit Product Form Modal */}
          {isCreating && (
            <div className="bg-white rounded-3xl p-6 border-2 border-[#1B5E20] shadow-xl space-y-4">
              <h4 className="text-base font-black text-[#1B5E20] border-b pb-2">
                {editingProduct
                  ? lang === 'ta' ? 'பொருளைத் திருத்துக' : 'Edit Product'
                  : lang === 'ta' ? 'புதிய பொருள் சேர்ப்பு' : 'Add New Product'}
              </h4>

              <form onSubmit={handleSaveProduct} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      பெயர் (Tamil):
                    </label>
                    <input
                      type="text"
                      required
                      value={nameTa}
                      onChange={(e) => setNameTa(e.target.value)}
                      placeholder="எ.கா: பொன்னி அரிசி 1கிலோ"
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-[#1B5E20]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Name (English):
                    </label>
                    <input
                      type="text"
                      required
                      value={nameEn}
                      onChange={(e) => setNameEn(e.target.value)}
                      placeholder="e.g. White Ponni Rice"
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-[#1B5E20]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      வகை (Category):
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as CategoryId)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs font-bold focus:ring-2 focus:ring-[#1B5E20]"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nameTa} ({c.nameEn})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      படம் URL (Image URL):
                    </label>
                    <input
                      type="url"
                      required
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs focus:ring-2 focus:ring-[#1B5E20]"
                    />
                  </div>
                </div>

                {/* Weight Option Prices */}
                <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
                  <h5 className="text-xs font-black text-amber-900 mb-2 uppercase">
                    எடை வாரியான விலை நிர்ணயம் (Weight Prices - LKR):
                  </h5>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-gray-600 block">250g Price:</label>
                      <input
                        type="number"
                        value={price250g}
                        onChange={(e) => setPrice250g(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-gray-600 block">500g Price:</label>
                      <input
                        type="number"
                        value={price500g}
                        onChange={(e) => setPrice500g(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-gray-600 block">1kg Price:</label>
                      <input
                        type="number"
                        value={price1kg}
                        onChange={(e) => setPrice1kg(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-gray-600 block">5kg Price:</label>
                      <input
                        type="number"
                        value={price5kg}
                        onChange={(e) => setPrice5kg(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded-lg p-2 text-xs font-bold"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      விளக்கம் (Tamil):
                    </label>
                    <textarea
                      rows={2}
                      value={descriptionTa}
                      onChange={(e) => setDescriptionTa(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      Description (English):
                    </label>
                    <textarea
                      rows={2}
                      value={descriptionEn}
                      onChange={(e) => setDescriptionEn(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2.5 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      தள்ளுபடி % (Discount):
                    </label>
                    <input
                      type="number"
                      value={discountPercent}
                      onChange={(e) => setDiscountPercent(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2 text-xs font-bold"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-700 block mb-1">
                      கையிருப்பு அளவு (Stock Qty):
                    </label>
                    <input
                      type="number"
                      value={stockQty}
                      onChange={(e) => setStockQty(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl p-2 text-xs font-bold"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-2">
                  <label className="flex items-center gap-2 text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={isTodayOffer}
                      onChange={(e) => setIsTodayOffer(e.target.checked)}
                      className="w-4 h-4 text-[#FF6F00]"
                    />
                    <span>Today's Offer</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={isBestSeller}
                      onChange={(e) => setIsBestSeller(e.target.checked)}
                      className="w-4 h-4 text-[#1B5E20]"
                    />
                    <span>Best Seller</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={isNewArrival}
                      onChange={(e) => setIsNewArrival(e.target.checked)}
                      className="w-4 h-4 text-amber-500"
                    />
                    <span>New Arrival</span>
                  </label>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsCreating(false)}
                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-xl text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-[#1B5E20] text-white rounded-xl text-xs font-bold shadow-md"
                  >
                    Save Product
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Product Grid Table */}
          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-gray-50 text-gray-500 uppercase font-black">
                  <tr>
                    <th className="p-3">Product</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">1kg / Base Price</th>
                    <th className="p-3">Stock</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {products.map((p) => {
                    const basePrice = p.weightPrices[0]?.price || 0;
                    return (
                      <tr key={p.id} className="hover:bg-gray-50">
                        <td className="p-3 flex items-center gap-3">
                          <img src={p.images[0]} alt="" className="w-10 h-10 object-cover rounded-lg shrink-0" />
                          <div>
                            <div className="font-bold text-gray-900">{p.nameTa}</div>
                            <div className="text-[10px] text-gray-400">{p.nameEn}</div>
                          </div>
                        </td>
                        <td className="p-3 font-bold text-gray-600 uppercase">{p.category}</td>
                        <td className="p-3 font-bold text-[#FF6F00]">Rs. {basePrice}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded-full font-bold ${
                            p.inStock ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {p.inStock ? `${p.stockQty} Qty` : 'Out of Stock'}
                          </span>
                        </td>
                        <td className="p-3 text-right space-x-2">
                          <button
                            onClick={() => startEditProduct(p)}
                            className="p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteProduct(p.id)}
                            className="p-1.5 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: STOCK & PRICE MANAGEMENT */}
      {activeTab === 'stock' && (
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
          <h3 className="text-base font-black text-[#1B5E20]">
            {lang === 'ta' ? 'கையிருப்பு & உடனடி விலை புதுப்பிப்பு' : 'Fast Stock & Price Quick Manager'}
          </h3>
          <div className="space-y-3">
            {products.map((p) => (
              <div key={p.id} className="flex flex-wrap items-center justify-between p-3 bg-gray-50 rounded-2xl gap-3">
                <div className="flex items-center gap-3">
                  <img src={p.images[0]} alt="" className="w-10 h-10 object-cover rounded-xl" />
                  <div>
                    <h5 className="font-bold text-xs">{p.nameTa}</h5>
                    <p className="text-[10px] text-gray-400">{p.nameEn}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      onUpdateProduct({
                        ...p,
                        inStock: !p.inStock,
                        stockQty: !p.inStock ? 50 : 0,
                      })
                    }
                    className={`px-3 py-1 rounded-xl text-xs font-bold border transition-colors ${
                      p.inStock
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        : 'bg-red-100 text-red-800 border-red-300'
                    }`}
                  >
                    {p.inStock ? 'In Stock (Active)' : 'Out of Stock'}
                  </button>

                  <button
                    onClick={() => startEditProduct(p)}
                    className="px-3 py-1 bg-gray-200 text-gray-800 rounded-xl text-xs font-bold"
                  >
                    Edit Prices
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: OFFERS MANAGEMENT */}
      {activeTab === 'offers' && (
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
          <h3 className="text-base font-black text-[#1B5E20]">
            {lang === 'ta' ? 'ஆஃபர்கள் & சலுகைகள் மேலாண்மை' : 'Offers & Featured Badges'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((p) => (
              <div key={p.id} className="p-4 border rounded-2xl bg-gray-50 flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-xs">{p.nameTa}</h5>
                  <p className="text-[10px] text-gray-500">{p.discountPercent}% Discount Active</p>
                </div>

                <div className="flex gap-1">
                  <button
                    onClick={() =>
                      onUpdateProduct({ ...p, isTodayOffer: !p.isTodayOffer })
                    }
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                      p.isTodayOffer ? 'bg-amber-500 text-white' : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    Today's Offer
                  </button>

                  <button
                    onClick={() =>
                      onUpdateProduct({ ...p, isBestSeller: !p.isBestSeller })
                    }
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                      p.isBestSeller ? 'bg-[#1B5E20] text-white' : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    Best Seller
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: ORDERS MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
          <h3 className="text-base font-black text-[#1B5E20]">
            {lang === 'ta' ? 'வாடிக்கையாளர் ஆர்டர்கள் மேலாண்மை' : 'All Customer Orders Management'}
          </h3>

          <div className="space-y-4">
            {orders.map((o) => (
              <div key={o.id} className="p-4 border rounded-2xl bg-gray-50 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2">
                  <div>
                    <span className="font-black text-xs text-[#1B5E20]">{o.id}</span>
                    <span className="text-xs text-gray-500 ml-2">Customer: {o.customer.name} ({o.customer.phone})</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-gray-600">Status:</span>
                    <select
                      value={o.status}
                      onChange={(e) => onUpdateOrderStatus(o.id, e.target.value)}
                      className="bg-white border border-gray-300 rounded-lg p-1 text-xs font-bold text-gray-800"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Processing">Processing</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <div className="text-xs text-gray-700">
                  <p><strong>Address:</strong> {o.customer.address}, {o.customer.area}</p>
                  <p><strong>Total:</strong> Rs. {o.grandTotal} ({o.paymentMethod})</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
