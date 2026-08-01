import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { fetchMenu, createMenuItem, updateMenuItem, deleteMenuItem } from '../services/api';
import Loader from '../components/Loader';
import Swal from 'sweetalert2';
import { Plus, Edit, Trash2, Utensils, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

const categories = ['Starters', 'Main Course', 'Desserts', 'Beverages'];

const ManageMenu = () => {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('Main Course');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [availability, setAvailability] = useState(true);
  const [imageFile, setImageFile] = useState(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadMenu();
  }, []);

  const loadMenu = async () => {
    setLoading(true);
    try {
      const { data } = await fetchMenu();
      if (data.success) {
        setMenu(data.menu);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('item_name', itemName);
      formData.append('category', category);
      formData.append('price', price);
      formData.append('description', description);
      formData.append('availability', availability ? '1' : '0');
      if (imageFile) {
        formData.append('image', imageFile);
      }

      if (editingId) {
        await updateMenuItem(editingId, formData);
        Swal.fire({ icon: 'success', title: 'Menu Item Updated', timer: 1500, background: '#0f172a', color: '#f8fafc' });
      } else {
        await createMenuItem(formData);
        Swal.fire({ icon: 'success', title: 'Menu Item Created', timer: 1500, background: '#0f172a', color: '#f8fafc' });
      }
      resetForm();
      loadMenu();
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Save Failed', text: err.response?.data?.message || 'Error updating menu', background: '#0f172a', color: '#f8fafc' });
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.menu_id);
    setItemName(item.item_name);
    setCategory(item.category);
    setPrice(item.price);
    setDescription(item.description || '');
    setAvailability(!!item.availability);
    setImageFile(null);
  };

  const handleDelete = async (id) => {
    const res = await Swal.fire({
      title: 'Delete Menu Item?',
      text: 'Remove this item from the restaurant catalog?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      background: '#0f172a',
      color: '#f8fafc'
    });

    if (res.isConfirmed) {
      await deleteMenuItem(id);
      loadMenu();
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setItemName('');
    setCategory('Main Course');
    setPrice('');
    setDescription('');
    setAvailability(true);
    setImageFile(null);
  };

  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-8 space-y-8 overflow-y-auto">
        <div>
          <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">
            Gourmet Catalog Management
          </span>
          <h1 className="text-3xl font-bold font-serif text-slate-100 mt-1">Manage Food & Beverage Menu</h1>
        </div>

        {/* Add/Edit Form */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="font-serif font-bold text-slate-100 text-lg">
            {editingId ? 'Edit Dish Details' : 'Add New Gourmet Item'}
          </h3>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
                  Item Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Lobster Thermidor"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  required
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
                  Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="24.50"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
                Description & Ingredients
              </label>
              <textarea
                rows="2"
                placeholder="Description of the dish..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
              ></textarea>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
                  Image Upload (Multer)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files[0])}
                  className="w-full text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-amber-400 hover:file:bg-slate-700"
                />
              </div>

              <div className="flex items-center space-x-3 pt-4 sm:pt-0">
                <input
                  type="checkbox"
                  id="availCheck"
                  checked={availability}
                  onChange={(e) => setAvailability(e.target.checked)}
                  className="w-4 h-4 text-amber-500 bg-slate-900 border-slate-800 rounded focus:ring-amber-400"
                />
                <label htmlFor="availCheck" className="text-sm font-semibold text-slate-300">
                  Item In Stock & Available
                </label>
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl gold-gradient-bg text-slate-950 font-bold text-sm shadow-md hover:opacity-95 transition"
              >
                {editingId ? 'Update Item' : 'Add to Catalog'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold hover:bg-slate-700"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Menu Catalog Table */}
        {loading ? (
          <Loader text="Fetching Catalog..." />
        ) : (
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="font-serif font-bold text-slate-100 text-lg">Menu Items ({menu.length})</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="text-xs uppercase bg-slate-900/80 text-amber-400 border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">Item</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Availability</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {menu.map((m) => (
                    <tr key={m.menu_id} className="hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-semibold text-slate-100">{m.item_name}</td>
                      <td className="py-3 px-4">{m.category}</td>
                      <td className="py-3 px-4 font-mono text-amber-400">${parseFloat(m.price).toFixed(2)}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${m.availability ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                          {m.availability ? 'Available' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          onClick={() => handleEdit(m)}
                          className="p-1.5 rounded-lg bg-slate-800 text-amber-400 hover:bg-slate-700"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(m.menu_id)}
                          className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ManageMenu;
