
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Edit2, Trash2, Save, X, Image as ImageIcon, Film, Lock, ArrowRight } from 'lucide-react';
import SEO from './SEO';
import { useData, Item } from './DataContext';

const ADMIN_PASSWORD = "Imsocool1989";
const STORAGE_KEY = "vm_admin_auth";

const AdminPage: React.FC = () => {
  const { services, products, industries, printItems, merchandiseItems, updateItem, addItem, deleteItem } = useData();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState(false);
  
  const [activeTab, setActiveTab] = useState<'services' | 'products' | 'industries' | 'print' | 'merchandise'>('services');
  const [searchQuery, setSearchQuery] = useState("");
  
  // Edit/Add Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  // Check for existing session
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      localStorage.setItem(STORAGE_KEY, ADMIN_PASSWORD);
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
      setPasswordInput("");
    }
  };

  const getData = () => {
    switch(activeTab) {
      case 'services': return services;
      case 'products': return products;
      case 'industries': return industries;
      case 'print': return printItems;
      case 'merchandise': return merchandiseItems;
      default: return [];
    }
  };

  const filteredData = getData().filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSave = () => {
    if (!editingItem) return;

    const type = activeTab === 'services' ? 'service' : activeTab === 'products' ? 'product' : activeTab === 'industries' ? 'industry' : activeTab === 'print' ? 'print' : 'merchandise';

    if (editingItem.id) {
       // @ts-ignore
       updateItem(type, editingItem);
    } else {
       const newItem = { ...editingItem, id: Date.now() };
       addItem(type, newItem);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleDelete = (id: string | number) => {
    if (confirm("Are you sure you want to delete this item?")) {
        const type = activeTab === 'services' ? 'service' : activeTab === 'products' ? 'product' : activeTab === 'industries' ? 'industry' : activeTab === 'print' ? 'print' : 'merchandise';
        deleteItem(type, id);
    }
  };

  const openAddModal = () => {
      setEditingItem({
          id: '',
          title: '',
          category: '',
          description: '',
          price: 0,
          mediaUrl: '',
          mediaType: 'image',
          tags: []
      } as unknown as Item);
      setIsModalOpen(true);
  };

  const openEditModal = (item: Item) => {
      setEditingItem({...item});
      setIsModalOpen(true);
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center p-6 font-sans">
        <SEO title="Admin Login | Visualmotion" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-zinc-900/50 border border-white/10 p-10 rounded-[2.5rem] backdrop-blur-xl"
        >
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-light text-white mb-2">Restricted Access</h1>
            <p className="text-zinc-500 text-sm">Please enter the management key</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input 
                type="password"
                placeholder="Password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className={`w-full bg-black border rounded-2xl px-6 py-4 text-white focus:outline-none transition-all ${
                  authError ? 'border-red-500/50' : 'border-white/10 focus:border-white/30'
                }`}
                autoFocus
              />
              {authError && (
                <motion.p 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-[10px] uppercase tracking-widest font-bold mt-2 ml-4"
                >
                  Incorrect Key
                </motion.p>
              )}
            </div>
            <button 
              type="submit"
              className="w-full bg-white text-black py-4 rounded-2xl font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 group"
            >
              Verify <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen font-sans selection:bg-zinc-700 selection:text-white pb-20 relative">
       <SEO title="Admin Dashboard | Visualmotion" />

      {/* Top Nav */}
      <nav className="fixed top-0 left-0 w-full z-40 bg-black/80 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <h1 className="text-white font-medium text-lg">Content Manager</h1>
        <button 
          onClick={() => { localStorage.removeItem(STORAGE_KEY); setIsAuthenticated(false); }}
          className="text-zinc-500 hover:text-white text-xs uppercase tracking-widest font-bold transition-colors"
        >
          Logout
        </button>
      </nav>

      <div className="pt-32 px-6 md:px-12 max-w-7xl mx-auto">
        
        {/* Tab Switcher */}
        <div className="flex gap-6 border-b border-white/10 mb-8 overflow-x-auto custom-scrollbar">
            {['services', 'products', 'industries', 'print', 'merchandise'].map((tab) => (
                <button 
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`pb-4 text-sm font-medium transition-colors capitalize whitespace-nowrap ${
                        activeTab === tab ? 'text-white border-b-2 border-white' : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                >
                    {tab === 'print' ? 'Print Shop' : tab}
                </button>
            ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
            <div className="relative w-full md:max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input 
                    type="text" 
                    placeholder="Search items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm focus:outline-none focus:border-white/30"
                />
            </div>
            <button 
                onClick={openAddModal}
                className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl font-semibold hover:bg-zinc-200 transition-colors"
            >
                <Plus className="w-4 h-4" /> Add New
            </button>
        </div>

        {/* Data Grid */}
        <div className="grid grid-cols-1 gap-4">
            {filteredData.map(item => (
                <div key={item.id} className="bg-zinc-900/30 border border-white/10 rounded-xl p-4 flex flex-col md:flex-row gap-6 items-center">
                    {/* Media Preview */}
                    <div className="w-full md:w-32 h-24 bg-black rounded-lg overflow-hidden relative shrink-0">
                        {item.mediaType === 'video' ? (
                            <video src={item.mediaUrl} className="w-full h-full object-cover opacity-60" muted />
                        ) : (
                            <img src={item.mediaUrl} className="w-full h-full object-cover opacity-80" alt="" />
                        )}
                        <div className="absolute top-2 right-2 p-1 bg-black/60 rounded backdrop-blur-sm">
                            {item.mediaType === 'video' ? <Film className="w-3 h-3 text-white" /> : <ImageIcon className="w-3 h-3 text-white" />}
                        </div>
                    </div>

                    <div className="flex-grow text-center md:text-left">
                        <h3 className="text-white font-medium text-lg">{item.title}</h3>
                        <p className="text-zinc-500 text-sm mb-1">{item.category}</p>
                        <p className="text-zinc-400 text-xs line-clamp-1">{item.description}</p>
                    </div>

                    <div className="text-right min-w-[100px]">
                        <div className="text-white font-mono font-bold">R{item.price}</div>
                    </div>

                    <div className="flex gap-2">
                        <button onClick={() => openEditModal(item)} className="p-3 bg-zinc-800 rounded-lg hover:bg-zinc-700 text-white">
                            <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(item.id)} className="p-3 bg-zinc-800 rounded-lg hover:bg-red-900/50 text-red-400">
                            <Trash2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            ))}
            {filteredData.length === 0 && (
              <div className="text-center py-20 text-zinc-500">No items found in this category.</div>
            )}
        </div>

      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {isModalOpen && editingItem && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="bg-zinc-900 border border-white/10 rounded-2xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl text-white font-light">{editingItem.id ? 'Edit Item' : 'New Item'}</h2>
                        <button onClick={() => setIsModalOpen(false)}><X className="w-6 h-6 text-zinc-500 hover:text-white" /></button>
                    </div>

                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs uppercase text-zinc-500 font-bold mb-2">Title</label>
                                <input 
                                    value={editingItem.title} 
                                    onChange={e => setEditingItem({...editingItem, title: e.target.value})}
                                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-white/50 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase text-zinc-500 font-bold mb-2">Category</label>
                                <input 
                                    value={editingItem.category} 
                                    onChange={e => setEditingItem({...editingItem, category: e.target.value})}
                                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-white/50 outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs uppercase text-zinc-500 font-bold mb-2">Description</label>
                            <textarea 
                                value={editingItem.description} 
                                onChange={e => setEditingItem({...editingItem, description: e.target.value})}
                                rows={3}
                                className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-white/50 outline-none resize-none"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs uppercase text-zinc-500 font-bold mb-2">Price (R)</label>
                                <input 
                                    type="number"
                                    value={editingItem.price} 
                                    onChange={e => setEditingItem({...editingItem, price: parseFloat(e.target.value)})}
                                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-white/50 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase text-zinc-500 font-bold mb-2">Media Type</label>
                                <select 
                                    value={editingItem.mediaType}
                                    onChange={e => setEditingItem({...editingItem, mediaType: e.target.value as 'image'|'video'})}
                                    className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-white/50 outline-none"
                                >
                                    <option value="image">Image</option>
                                    <option value="video">Video (MP4)</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs uppercase text-zinc-500 font-bold mb-2">Media URL</label>
                            <input 
                                value={editingItem.mediaUrl} 
                                onChange={e => setEditingItem({...editingItem, mediaUrl: e.target.value})}
                                placeholder="https://..."
                                className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-white focus:border-white/50 outline-none"
                            />
                        </div>

                        <button 
                            onClick={handleSave}
                            className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-colors flex justify-center items-center gap-2"
                        >
                            <Save className="w-4 h-4" /> Save Changes
                        </button>
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminPage;
