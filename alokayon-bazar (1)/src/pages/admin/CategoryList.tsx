import React, { useState } from "react";
import { Plus, Trash2, Edit, Check, X, Image as ImageIcon, Upload } from "lucide-react";
import { useProducts } from "../../context/ProductContext";
import { Button } from "../../components/ui/Button";

export const CategoryList: React.FC = () => {
  const { categories, addCategory, deleteCategory, updateCategory } = useProducts();
  const [newCategory, setNewCategory] = useState({ name: "", image: "" });
  const [isAdding, setIsAdding] = useState(false);
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [editValue, setEditValue] = useState({ name: "", image: "" });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isNew: boolean) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (isNew) {
          setNewCategory(prev => ({ ...prev, image: reader.result as string }));
        } else {
          setEditValue(prev => ({ ...prev, image: reader.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategory.name.trim()) {
      addCategory({
        name: newCategory.name.trim(),
        image: newCategory.image.trim() || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
      });
      setNewCategory({ name: "", image: "" });
      setIsAdding(false);
    }
  };

  const handleUpdate = (id: string) => {
    if (editValue.name.trim()) {
      updateCategory(id, {
        name: editValue.name.trim(),
        image: editValue.image.trim()
      });
    }
    setEditingCategory(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Categories</h1>
        <Button
          className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600"
          onClick={() => setIsAdding(true)}
        >
          <Plus className="w-5 h-5 mr-2" /> Add Category
        </Button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-top-2">
          <form onSubmit={handleAdd} className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  autoFocus
                  type="text"
                  placeholder="Enter category name"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-50"
                />
              </div>
              <div className="flex-1 flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={newCategory.image}
                    onChange={(e) => setNewCategory({ ...newCategory, image: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-50"
                  />
                </div>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, true)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <Button type="button" variant="outline" className="px-3">
                    <Upload className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="flex gap-2 justify-end">
              <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>
                Cancel
              </Button>
              <Button type="submit">Save Category</Button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((category, idx) => (
          <div
            key={`${category.id}-${idx}`}
            className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-4 group hover:border-orange-200 transition-colors"
          >
            {editingCategory === category.id ? (
              <div className="flex flex-col gap-2 w-full">
                <input
                  autoFocus
                  type="text"
                  value={editValue.name}
                  onChange={(e) => setEditValue({ ...editValue, name: e.target.value })}
                  className="w-full px-3 py-1 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-50"
                  placeholder="Category Name"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editValue.image}
                    onChange={(e) => setEditValue({ ...editValue, image: e.target.value })}
                    className="flex-1 px-3 py-1 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-50"
                    placeholder="Image URL"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleUpdate(category.id);
                      if (e.key === "Escape") setEditingCategory(null);
                    }}
                  />
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, false)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <button className="p-1.5 border border-slate-200 rounded-lg hover:bg-slate-50">
                      <Upload className="w-4 h-4 text-slate-500" />
                    </button>
                  </div>
                </div>
                <div className="flex justify-end gap-2 mt-2">
                  <button
                    onClick={() => setEditingCategory(null)}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleUpdate(category.id)}
                    className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                    <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="font-bold text-slate-900 text-lg">{category.name}</span>
                </div>
                <div className="flex gap-2 justify-end pt-2 border-t border-slate-100 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <button
                    className="p-2 text-slate-400 hover:text-blue-500 transition-colors"
                    onClick={() => {
                      setEditingCategory(category.id);
                      setEditValue({ name: category.name, image: category.image });
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    className="p-2 text-red-500 hover:text-red-600 hover:bg-red-50 transition-colors rounded-lg"
                    onClick={() => {
                      if (
                        window.confirm(
                          `Delete category "${category.name}"? This will not delete products in this category.`
                        )
                      ) {
                        deleteCategory(category.id);
                      }
                    }}
                    title="Delete Category"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
