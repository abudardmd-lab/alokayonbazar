import React from "react";
import { Link } from "react-router-dom";
import { Edit, Trash2, Plus, Search, Minus } from "lucide-react";
import { useProducts } from "../../context/ProductContext";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/Button";

export const ProductList: React.FC = () => {
  const { products, deleteProduct, updateProduct } = useProducts();
  const { user } = useAuth();
  const [search, setSearch] = React.useState("");

  const filteredProducts = products.filter((p) => {
    const matchesSearch = (p.name?.toLowerCase() || "").includes(search.toLowerCase());
    const matchesSeller = user?.role === "seller" ? p.sellerId === user.id : true;
    return matchesSearch && matchesSeller;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Products</h1>
        <Link to="/admin/add-product" className="w-full sm:w-auto">
          <Button className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600">
            <Plus className="w-5 h-5 mr-2" /> Add Product
          </Button>
        </Link>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Product</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Category</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Price</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900">Stock</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover bg-slate-100"
                      />
                      <div>
                        <p className="font-medium text-slate-900 line-clamp-1">{product.name}</p>
                        <p className="text-xs text-slate-500">SKU: {product.sku || "N/A"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{product.category}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">
                    ${(product.price || 0).toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span
                        className={`px-2 py-1 rounded-full text-[10px] uppercase tracking-wider font-black text-center w-fit ${
                          product.stock <= 0
                            ? "bg-red-100 text-red-700 border border-red-200"
                            : product.stock < 5
                            ? "bg-orange-100 text-orange-700 border border-orange-200"
                            : "bg-emerald-100 text-emerald-700 border border-emerald-200"
                        }`}
                      >
                        {product.stock <= 0 ? "Out of Stock" : product.stock < 5 ? "Low Stock" : "In Stock"}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-700">{product.stock}</span>
                        <div className="flex flex-col">
                          <button 
                            onClick={() => updateProduct(product.id, { ...product, stock: product.stock + 1 })}
                            className="text-slate-400 hover:text-orange-500 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button 
                            onClick={() => updateProduct(product.id, { ...product, stock: Math.max(0, product.stock - 1) })}
                            className="text-slate-400 hover:text-orange-500 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      {product.stock > 0 && (
                        <button
                          onClick={() => updateProduct(product.id, { ...product, stock: 0 })}
                          className="text-[10px] text-red-500 hover:text-red-700 hover:underline mt-1"
                        >
                          Set Out of Stock
                        </button>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {product.stock > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-slate-400 hover:text-orange-500"
                          title="Mark as Out of Stock"
                          onClick={() => updateProduct(product.id, { ...product, stock: 0 })}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                      )}
                      <Link to={`/admin/edit-product/${product.id}`}>
                        <Button variant="ghost" size="sm" className="text-slate-400 hover:text-blue-500">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </Link>
                      {(user?.role === "admin" || user?.role === "moderator" || (user?.role === "seller" && product.sellerId === user.id)) && (
                        <button
                          type="button"
                          className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                          onClick={() => {
                            if (window.confirm("Delete this product?")) deleteProduct(product.id);
                          }}
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
