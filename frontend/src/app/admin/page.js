"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit2, Trash2, X, Save } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("services"); // "services" | "blog"
  const [services, setServices] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const checkAuth = () => {
      const savedUser = localStorage.getItem("luxe_user");
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
        if (parsed.email !== "saptarshimasid@gmail.com" && !parsed.is_admin) {
          router.push("/");
        } else {
          fetchData();
        }
      } else {
        router.push("/");
      }
    };
    checkAuth();
  }, [router]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resServices, resBlog] = await Promise.all([
        fetch("http://127.0.0.1:8000/api/services"),
        fetch("http://127.0.0.1:8000/api/blog")
      ]);
      if (resServices.ok) setServices(await resServices.json());
      if (resBlog.ok) setPosts(await resBlog.json());
    } catch (err) {
      console.error("Error fetching data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, type) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    const token = localStorage.getItem("luxe_token");
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/${type}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        if (type === "services") setServices(services.filter(s => s.id !== id));
        else setPosts(posts.filter(p => p.id !== id));
      } else {
        alert("Failed to delete. Make sure you have admin rights.");
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const openModal = (item = null) => {
    setEditingItem(item);
    if (item) {
      setFormData(item);
    } else {
      setFormData(
        activeTab === "services"
          ? { title: "", category: "Hair", description: "", duration_min: 60, price: 100, image_url: "" }
          : { title: "", category: "Skincare", snippet: "", content: "", image_url: "", author_name: user?.full_name || "Admin" }
      );
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("luxe_token");
    const isEdit = !!editingItem;
    const url = isEdit 
      ? `http://127.0.0.1:8000/api/${activeTab}/${editingItem.id}`
      : `http://127.0.0.1:8000/api/${activeTab}`;
    const method = isEdit ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setIsModalOpen(false);
        fetchData();
      } else {
        const err = await res.json();
        alert(err.detail || "Failed to save item.");
      }
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  if (!user || loading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#f9f9f8]">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#f9f9f8] pt-32 pb-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-10 border-b border-[#e2e2e2] pb-6">
          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#705b3a] font-bold block mb-2">
              Sanctuary Management
            </span>
            <h1 className="font-serif text-3xl md:text-4xl text-[#1a1c1c] font-semibold">Admin Dashboard</h1>
          </div>
          <button
            onClick={() => openModal()}
            className="flex items-center gap-2 bg-[#705b3a] text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest transition-all shadow-md hover:brightness-105"
          >
            <Plus size={14} /> Add {activeTab === "services" ? "Service" : "Post"}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 mb-8">
          {["services", "blog"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-sm font-semibold uppercase tracking-widest pb-2 border-b-2 transition-all ${
                activeTab === tab ? "border-[#705b3a] text-[#705b3a]" : "border-transparent text-[#4d463c]/60 hover:text-[#4d463c]"
              }`}
            >
              {tab === "blog" ? "Journal" : "Services"}
            </button>
          ))}
        </div>

        {/* Content List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTab === "services" && services.map((service) => (
            <div key={service.id} className="bg-white border border-[#e2e2e2] rounded-2xl p-5 shadow-sm">
              <img src={service.image_url} alt={service.title} className="w-full h-40 object-cover rounded-xl mb-4" />
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-serif text-lg font-semibold text-[#1a1c1c]">{service.title}</h3>
                <span className="text-xs font-semibold text-[#705b3a]">${service.price}</span>
              </div>
              <p className="text-xs text-[#4d463c]/70 line-clamp-2 mb-4">{service.description}</p>
              <div className="flex justify-end gap-2 border-t border-[#e2e2e2]/60 pt-4">
                <button onClick={() => openModal(service)} className="p-2 text-[#4d463c] hover:bg-[#e2e2e2]/40 rounded-full transition-colors"><Edit2 size={16} /></button>
                <button onClick={() => handleDelete(service.id, "services")} className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}

          {activeTab === "blog" && posts.map((post) => (
            <div key={post.id} className="bg-white border border-[#e2e2e2] rounded-2xl p-5 shadow-sm">
              <img src={post.image_url} alt={post.title} className="w-full h-40 object-cover rounded-xl mb-4" />
              <h3 className="font-serif text-lg font-semibold text-[#1a1c1c] mb-2 line-clamp-2">{post.title}</h3>
              <p className="text-xs text-[#4d463c]/70 line-clamp-2 mb-4">{post.snippet}</p>
              <div className="flex justify-end gap-2 border-t border-[#e2e2e2]/60 pt-4">
                <button onClick={() => openModal(post)} className="p-2 text-[#4d463c] hover:bg-[#e2e2e2]/40 rounded-full transition-colors"><Edit2 size={16} /></button>
                <button onClick={() => handleDelete(post.id, "blog")} className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-2xl rounded-3xl p-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-6 border-b border-[#e2e2e2] pb-4">
                <h2 className="font-serif text-2xl font-semibold">{editingItem ? "Edit" : "Add"} {activeTab === "services" ? "Service" : "Post"}</h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-[#e2e2e2]/40 rounded-full"><X size={20} /></button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Title</label>
                    <input required type="text" value={formData.title || ""} onChange={e => setFormData({...formData, title: e.target.value})} className="border border-[#e2e2e2] rounded-lg p-2.5 text-sm" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Category</label>
                    <input required type="text" value={formData.category || ""} onChange={e => setFormData({...formData, category: e.target.value})} className="border border-[#e2e2e2] rounded-lg p-2.5 text-sm" />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Image URL</label>
                  <input required type="url" value={formData.image_url || ""} onChange={e => setFormData({...formData, image_url: e.target.value})} className="border border-[#e2e2e2] rounded-lg p-2.5 text-sm" />
                </div>

                {activeTab === "services" ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Duration (min)</label>
                        <input required type="number" value={formData.duration_min || ""} onChange={e => setFormData({...formData, duration_min: parseInt(e.target.value)})} className="border border-[#e2e2e2] rounded-lg p-2.5 text-sm" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Price ($)</label>
                        <input required type="number" step="0.01" value={formData.price || ""} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} className="border border-[#e2e2e2] rounded-lg p-2.5 text-sm" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Description</label>
                      <textarea required rows={3} value={formData.description || ""} onChange={e => setFormData({...formData, description: e.target.value})} className="border border-[#e2e2e2] rounded-lg p-2.5 text-sm" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Snippet</label>
                      <input required type="text" value={formData.snippet || ""} onChange={e => setFormData({...formData, snippet: e.target.value})} className="border border-[#e2e2e2] rounded-lg p-2.5 text-sm" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Content</label>
                      <textarea required rows={5} value={formData.content || ""} onChange={e => setFormData({...formData, content: e.target.value})} className="border border-[#e2e2e2] rounded-lg p-2.5 text-sm" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] uppercase tracking-wider text-[#4d463c]/60 font-semibold">Author Name</label>
                      <input required type="text" value={formData.author_name || ""} onChange={e => setFormData({...formData, author_name: e.target.value})} className="border border-[#e2e2e2] rounded-lg p-2.5 text-sm" />
                    </div>
                  </>
                )}

                <div className="pt-4 flex justify-end gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#4d463c] hover:bg-[#e2e2e2]/40 rounded-full transition-all">Cancel</button>
                  <button type="submit" className="flex items-center gap-2 bg-[#705b3a] text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest shadow-md hover:brightness-105 transition-all">
                    <Save size={14} /> Save
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
