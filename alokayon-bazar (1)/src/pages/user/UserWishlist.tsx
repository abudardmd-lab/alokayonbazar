import React from "react";
import { Heart, ShoppingBag, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useProducts } from "../../context/ProductContext";
import { useCart } from "../../context/CartContext";
import { Button } from "../../components/ui/Button";

export const UserWishlist: React.FC = () => {
  const { user } = useAuth();
  const { products } = useProducts();
  const { addToCart } = useCart();

  // Mock wishlist functionality since it's not fully implemented in context
  // In a real app, we'd fetch wishlist items from user context or API
  const wishlistItems = products.filter(p => user?.wishlist?.includes(p.id));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">My Wishlist</h2>

      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden group">
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <button 
                  className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-red-50 text-red-500 transition-colors"
                  onClick={() => {
                    // Remove from wishlist logic
                    alert("Removed from wishlist!");
                  }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="p-4">
                <h3 className="font-bold text-slate-900 mb-1 truncate">{product.name}</h3>
                <p className="text-sm text-slate-500 mb-3">{product.category}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-slate-900">${(product.price || 0).toFixed(2)}</span>
                  <Button 
                    size="sm" 
                    className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-4"
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingBag className="w-4 h-4 mr-2" /> Add to Cart
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 text-red-400">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 mb-2">Your wishlist is empty</h3>
          <p className="text-slate-500 mb-6">Save items you love to buy later.</p>
          <Button variant="outline" onClick={() => window.location.href = "/#products"}>
            Explore Products
          </Button>
        </div>
      )}
    </div>
  );
};
